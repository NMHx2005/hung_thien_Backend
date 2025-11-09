import { Request, Response, NextFunction } from 'express';
import multer from 'multer';
import ApiError from '../utils/ApiError';
import { StatusCode } from '../utils/constants';
import { streamUpload } from '../helpers/streamUpload';

// Configure multer memory storage
const storage = multer.memoryStorage();

// File filter
const fileFilter = (req: Request, file: Express.Multer.File, cb: multer.FileFilterCallback) => {
    if (file.mimetype.startsWith('image/')) {
        cb(null, true);
    } else {
        cb(new Error('Chỉ chấp nhận file ảnh'));
    }
};

// Configure multer
export const upload = multer({
    storage,
    limits: {
        fileSize: 5 * 1024 * 1024 // 5MB
    },
    fileFilter: fileFilter
});

// Middleware for uploading single photo
export const uploadPhoto = (req: Request, res: Response, next: NextFunction): void => {
    const singleUpload = upload.single('photo');

    singleUpload(req, res, async (err: any) => {
        if (err instanceof multer.MulterError) {
            if (err.code === 'LIMIT_FILE_SIZE') {
                return next(new ApiError('Kích thước file quá lớn (tối đa 5MB)', StatusCode.BAD_REQUEST));
            }
            return next(new ApiError(`Lỗi tải lên file: ${err.message}`, StatusCode.BAD_REQUEST));
        } else if (err) {
            return next(err);
        }

        // If file was uploaded, upload to Cloudinary
        if (req.file) {
            try {
                const result = await streamUpload(req.file.buffer);
                req.body.photo = result.url;
            } catch (error) {
                return next(new ApiError('Lỗi khi tải lên Cloudinary', StatusCode.INTERNAL_SERVER));
            }
        }

        next();
    });
};

// Middleware for uploading multiple photos
export const uploadMultiple = (fieldName: string, maxCount: number = 5) => {
    return (req: Request, res: Response, next: NextFunction): void => {
        const multiUpload = upload.array(fieldName, maxCount);

        multiUpload(req, res, async (err: any) => {
            if (err instanceof multer.MulterError) {
                if (err.code === 'LIMIT_FILE_SIZE') {
                    return next(new ApiError('Kích thước file quá lớn (tối đa 5MB)', StatusCode.BAD_REQUEST));
                } else if (err.code === 'LIMIT_UNEXPECTED_FILE') {
                    return next(new ApiError(`Tối đa ${maxCount} files`, StatusCode.BAD_REQUEST));
                }
                return next(new ApiError(`Lỗi tải lên file: ${err.message}`, StatusCode.BAD_REQUEST));
            } else if (err) {
                return next(err);
            }

            // If files were uploaded, upload to Cloudinary
            if (req.files && Array.isArray(req.files)) {
                try {
                    const uploadPromises = (req.files as Express.Multer.File[]).map(file => 
                        streamUpload(file.buffer).then(result => result.url)
                    );
                    const imageUrls = await Promise.all(uploadPromises);
                    req.body.photos = imageUrls;
                } catch (error) {
                    return next(new ApiError('Lỗi khi tải lên Cloudinary', StatusCode.INTERNAL_SERVER));
                }
            }

            next();
        });
    };
};