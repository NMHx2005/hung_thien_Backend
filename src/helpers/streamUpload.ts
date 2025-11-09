import cloudinary from 'cloudinary';
import streamifier from 'streamifier';
import { config } from 'dotenv';
import { logger } from '../utils/logger';

config();

interface CloudinaryResult {
    url: string;
    secure_url: string;
    public_id: string;
    [key: string]: any;
}

interface UploadOptions {
    folder?: string;
    resourceType?: 'image' | 'video' | 'raw' | 'auto';
}

// Kiểm tra Cloudinary config
const cloudinaryConfig = {
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET
};

// Chỉ cấu hình Cloudinary nếu có đủ thông tin
if (cloudinaryConfig.cloud_name && cloudinaryConfig.api_key && cloudinaryConfig.api_secret) {
    cloudinary.v2.config(cloudinaryConfig);
    logger.info('Cloudinary configured successfully');
} else {
    logger.warn('Cloudinary configuration is missing. Image uploads will be disabled.');
}

export const streamUpload = (buffer: Buffer, options: UploadOptions = {}): Promise<CloudinaryResult> => {
    // Kiểm tra nếu Cloudinary chưa được cấu hình
    if (!cloudinaryConfig.cloud_name || !cloudinaryConfig.api_key || !cloudinaryConfig.api_secret) {
        return Promise.reject(new Error('Cloudinary is not configured'));
    }

    return new Promise((resolve, reject) => {
        const folder = options.folder || 'services';
        const resourceType = options.resourceType || 'auto';

        const stream = cloudinary.v2.uploader.upload_stream(
            {
                folder,
                resource_type: resourceType
            },
            (error, result) => {
                if (result) {
                    resolve(result as CloudinaryResult);
                } else {
                    reject(error);
                }
            }
        );
        streamifier.createReadStream(buffer).pipe(stream);
    });
}; 