import { Request, Response, NextFunction } from 'express';
import Contact from '../models/Contact';
import ApiError from '../utils/ApiError';
import { StatusCode } from '../utils/constants';

export const submitContactForm = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        const contact = await Contact.create(req.body);
        res.status(StatusCode.CREATED).json({
            success: true,
            data: contact
        });
    } catch (error) {
        next(error);
    }
};

export const getContacts = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        const contacts = await Contact.find().sort({ createdAt: -1 });
        res.status(StatusCode.OK).json({
            success: true,
            count: contacts.length,
            data: contacts
        });
    } catch (error) {
        next(error);
    }
};

export const getContact = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        const contact = await Contact.findById(req.params.id);
        if (!contact) {
            return next(new ApiError('Không tìm thấy liên hệ', StatusCode.NOT_FOUND));
        }
        res.status(StatusCode.OK).json({
            success: true,
            data: contact
        });
    } catch (error) {
        next(error);
    }
};

export const updateContactStatus = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        const contact = await Contact.findByIdAndUpdate(
            req.params.id,
            { status: req.body.status },
            { new: true, runValidators: true }
        );
        if (!contact) {
            return next(new ApiError('Không tìm thấy liên hệ', StatusCode.NOT_FOUND));
        }
        res.status(StatusCode.OK).json({
            success: true,
            data: contact
        });
    } catch (error) {
        next(error);
    }
};

export const deleteContact = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        const contact = await Contact.findById(req.params.id);
        if (!contact) {
            return next(new ApiError('Không tìm thấy liên hệ', StatusCode.NOT_FOUND));
        }
        await contact.deleteOne();
        res.status(StatusCode.OK).json({
            success: true,
            data: {}
        });
    } catch (error) {
        next(error);
    }
}; 