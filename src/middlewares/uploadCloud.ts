import { Request, Response, NextFunction } from 'express';
import { streamUpload } from '../helpers/streamUpload';
import { logger } from '../utils/logger';
import ApiError from '../utils/ApiError';
import { StatusCode } from '../utils/constants';

type UploadMiddleware = (req: Request, res: Response, next: NextFunction) => void;

export const createUploadSingle = (folder?: string): UploadMiddleware => {
    return (req: Request, res: Response, next: NextFunction) => {
        if (req.file) {
            const uploadToCloudinary = async (buffer: Buffer) => {
                try {
                    const result = await streamUpload(buffer, { folder });
                    req.body[req.file!.fieldname] = result.secure_url;
                    next();
                } catch (error: any) {
                    if (error?.message === 'Cloudinary is not configured') {
                        logger.warn('Cloudinary is not configured. Skipping image upload.');
                        next();
                    } else {
                        logger.error('Upload error:', error);
                        next(new ApiError('Lỗi khi tải lên hình ảnh', StatusCode.INTERNAL_SERVER));
                    }
                }
            };

            uploadToCloudinary(req.file.buffer);
        } else {
            next();
        }
    };
};

export const uploadSingle = createUploadSingle('services');