import { Request, Response, NextFunction } from 'express';
import Event from '../models/Event';
import ApiError from '../utils/ApiError';
import { MESSAGES, StatusCode } from '../utils/constants';

const parseBoolean = (value: any, fallback: boolean): boolean => {
    if (typeof value === 'boolean') {
        return value;
    }
    if (typeof value === 'string') {
        const normalized = value.trim().toLowerCase();
        if (['true', '1', 'yes', 'on'].includes(normalized)) {
            return true;
        }
        if (['false', '0', 'no', 'off'].includes(normalized)) {
            return false;
        }
    }
    return fallback;
};

const parseStringArray = (value: any): string[] => {
    if (!value) {
        return [];
    }
    if (Array.isArray(value)) {
        return value
            .map((item) => (typeof item === 'string' ? item.trim() : String(item)))
            .filter((item) => item.length > 0);
    }
    if (typeof value === 'string') {
        return value
            .split(',')
            .map((item) => item.trim())
            .filter((item) => item.length > 0);
    }
    return [];
};

const parseDate = (value: any): Date | undefined => {
    if (!value) {
        return undefined;
    }
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? undefined : date;
};

// @desc    Get events list
// @route   GET /api/events
// @access  Public
export const getEvents = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        const {
            page = '1',
            limit = '10',
            sort = 'eventDate',
            order = 'desc',
            status = 'published',
            search = '',
            featured
        } = req.query;

        const pageNum = Math.max(parseInt(page as string, 10) || 1, 1);
        const limitNum = Math.max(parseInt(limit as string, 10) || 10, 1);
        const skip = (pageNum - 1) * limitNum;

        const filters: Record<string, any> = {};

        if (status !== 'all') {
            filters.isPublished = status === 'draft' ? false : true;
        }

        if (typeof featured === 'string') {
            filters.isFeatured = parseBoolean(featured, false);
        }

        if (typeof search === 'string' && search.trim().length > 0) {
            const searchRegex = new RegExp(search.trim(), 'i');
            filters.$or = [
                { title: searchRegex },
                { excerpt: searchRegex },
                { categories: { $in: [searchRegex] } }
            ];
        }

        const sortField = typeof sort === 'string' && sort.trim().length > 0 ? sort : 'eventDate';
        const sortOrder: 1 | -1 = (typeof order === 'string' && order.toLowerCase() === 'asc') ? 1 : -1;
        const sortOptions: Record<string, 1 | -1> = { [sortField]: sortOrder };
        if (sortField !== 'createdAt') {
            sortOptions.createdAt = -1;
        }

        const events = await Event.find(filters)
            .sort(sortOptions)
            .skip(skip)
            .limit(limitNum);

        const total = await Event.countDocuments(filters);

        res.status(StatusCode.OK).json({
            success: true,
            count: events.length,
            total,
            data: events,
            currentPage: pageNum,
            totalPages: Math.ceil(total / limitNum)
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Get event by id
// @route   GET /api/events/:id
// @access  Public
export const getEventById = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        const event = await Event.findById(req.params.id);

        if (!event) {
            return next(new ApiError(MESSAGES.EVENT.NOT_FOUND, StatusCode.NOT_FOUND));
        }

        res.status(StatusCode.OK).json({
            success: true,
            data: event
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Get event by slug
// @route   GET /api/events/slug/:slug
// @access  Public
export const getEventBySlug = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        const event = await Event.findOne({ slug: req.params.slug });

        if (!event) {
            return next(new ApiError(MESSAGES.EVENT.NOT_FOUND, StatusCode.NOT_FOUND));
        }

        res.status(StatusCode.OK).json({
            success: true,
            data: event
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Create new event
// @route   POST /api/events
// @access  Private/Admin
export const createEvent = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        const {
            title,
            slug,
            excerpt,
            content,
            image,
            categories,
            tags,
            location,
            eventDate,
            endDate,
            isFeatured,
            isPublished
        } = req.body;

        const normalizedSlug = typeof slug === 'string' ? slug.trim().toLowerCase() : slug;
        const isPublishedValue = parseBoolean(isPublished, true);

        const event = await Event.create({
            title,
            slug: normalizedSlug,
            excerpt,
            content,
            image,
            categories: parseStringArray(categories),
            tags: parseStringArray(tags),
            location,
            eventDate: parseDate(eventDate),
            endDate: parseDate(endDate),
            isFeatured: parseBoolean(isFeatured, false),
            isPublished: isPublishedValue,
            publishedAt: isPublishedValue ? new Date() : undefined
        });

        res.status(StatusCode.CREATED).json({
            success: true,
            message: MESSAGES.EVENT.CREATED,
            data: event
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Update event
// @route   PATCH /api/events/:id
// @access  Private/Admin
export const updateEvent = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        const {
            title,
            slug,
            excerpt,
            content,
            image,
            categories,
            tags,
            location,
            eventDate,
            endDate,
            isFeatured,
            isPublished
        } = req.body;

        const setData: Record<string, any> = {};
        const unsetData: Record<string, any> = {};

        if (title !== undefined) setData.title = title;
        if (slug !== undefined) setData.slug = typeof slug === 'string' ? slug.trim().toLowerCase() : slug;
        if (excerpt !== undefined) setData.excerpt = excerpt;
        if (content !== undefined) setData.content = content;
        if (image) setData.image = image;
        if (categories !== undefined) setData.categories = parseStringArray(categories);
        if (tags !== undefined) setData.tags = parseStringArray(tags);
        if (location !== undefined) setData.location = location;
        if (eventDate !== undefined) setData.eventDate = parseDate(eventDate);
        if (endDate !== undefined) setData.endDate = parseDate(endDate);
        if (isFeatured !== undefined) setData.isFeatured = parseBoolean(isFeatured, false);

        const updatePayload: Record<string, any> = {};
        if (isPublished !== undefined) {
            const isPublishedValue = parseBoolean(isPublished, true);
            setData.isPublished = isPublishedValue;
            if (isPublishedValue) {
                setData.publishedAt = new Date();
            } else {
                unsetData.publishedAt = '';
            }
        }

        if (Object.keys(setData).length > 0) {
            updatePayload.$set = setData;
        }

        if (Object.keys(unsetData).length > 0) {
            updatePayload.$unset = unsetData;
        }

        const event = await Event.findByIdAndUpdate(
            req.params.id,
            Object.keys(updatePayload).length > 0 ? updatePayload : {},
            { new: true, runValidators: true }
        );

        if (!event) {
            return next(new ApiError(MESSAGES.EVENT.NOT_FOUND, StatusCode.NOT_FOUND));
        }

        res.status(StatusCode.OK).json({
            success: true,
            message: MESSAGES.EVENT.UPDATED,
            data: event
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Delete event
// @route   DELETE /api/events/:id
// @access  Private/Admin
export const deleteEvent = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        const event = await Event.findById(req.params.id);

        if (!event) {
            return next(new ApiError(MESSAGES.EVENT.NOT_FOUND, StatusCode.NOT_FOUND));
        }

        await event.deleteOne();

        res.status(StatusCode.OK).json({
            success: true,
            message: MESSAGES.EVENT.DELETED,
            data: {}
        });
    } catch (error) {
        next(error);
    }
};

