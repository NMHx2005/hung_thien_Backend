import { Request, Response, NextFunction } from 'express';
import Page from '../models/Page';
import ApiError from '../utils/ApiError';
import { StatusCode } from '../utils/constants';
import { logger } from '../utils/logger';

// @desc    Get all pages
// @route   GET /api/pages
// @access  Public
export const getPages = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        const { page = 1, limit = 10, search = '' } = req.query;
        const skip = (Number(page) - 1) * Number(limit);

        const query = search
            ? {
                $or: [
                    { title: { $regex: search, $options: 'i' } },
                    { content: { $regex: search, $options: 'i' } }
                ]
            }
            : {};

        const pages = await Page.find(query)
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(Number(limit));

        const total = await Page.countDocuments(query);

        res.status(StatusCode.OK).json({
            success: true,
            count: pages.length,
            total,
            data: pages
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Get single page
// @route   GET /api/pages/:id
// @access  Public
export const getPage = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        const page = await Page.findById(req.params.id);

        if (!page) {
            return next(new ApiError('Không tìm thấy trang', StatusCode.NOT_FOUND));
        }

        res.status(StatusCode.OK).json({
            success: true,
            data: page
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Get page by slug
// @route   GET /api/pages/slug/:slug
// @access  Public
export const getPageBySlug = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        const page = await Page.findOne({ slug: req.params.slug });

        if (!page) {
            return next(new ApiError('Không tìm thấy trang', StatusCode.NOT_FOUND));
        }

        res.status(StatusCode.OK).json({
            success: true,
            data: page
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Create page
// @route   POST /api/pages
// @access  Private/Admin
export const createPage = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        const page = await Page.create(req.body);

        res.status(StatusCode.CREATED).json({
            success: true,
            data: page
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Update page
// @route   PUT /api/pages/:id
// @access  Private/Admin
export const updatePage = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        let page = await Page.findById(req.params.id);

        if (!page) {
            return next(new ApiError('Không tìm thấy trang', StatusCode.NOT_FOUND));
        }

        page = await Page.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true
        });

        res.status(StatusCode.OK).json({
            success: true,
            data: page
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Delete page
// @route   DELETE /api/pages/:id
// @access  Private/Admin
export const deletePage = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        const page = await Page.findById(req.params.id);

        if (!page) {
            return next(new ApiError('Không tìm thấy trang', StatusCode.NOT_FOUND));
        }

        await page.deleteOne();

        res.status(StatusCode.OK).json({
            success: true,
            data: {}
        });
    } catch (error) {
        next(error);
    }
};
