import { Request, Response, NextFunction } from 'express';
import { uploadImage, deleteImage } from '../services/cloudinaryService';
import ApiError from '../utils/ApiError';
import { StatusCode } from '../utils/constants';
import { logger } from '../utils/logger';

// @desc    Upload file to Cloudinary
// @route   POST /api/upload
// @access  Private
export const uploadFile = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        if (!req.file) {
            return next(new ApiError('Vui lòng chọn file để upload', StatusCode.BAD_REQUEST));
        }

        const result = await uploadImage(req.file);

        res.status(StatusCode.OK).json({
            success: true,
            data: {
                url: result.url,
                publicId: result.publicId
            }
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Delete file from Cloudinary
// @route   DELETE /api/upload/:publicId
// @access  Private
export const deleteFile = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        const { publicId } = req.params;

        if (!publicId) {
            return next(new ApiError('Vui lòng cung cấp publicId', StatusCode.BAD_REQUEST));
        }

        await deleteImage(publicId);

        res.status(StatusCode.OK).json({
            success: true,
            message: 'Xóa file thành công'
        });
    } catch (error) {
        next(error);
    }
}; 