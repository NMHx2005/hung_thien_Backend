import { v2 as cloudinary } from 'cloudinary';
import streamifier from 'streamifier';

export const uploadImage = (file: Express.Multer.File): Promise<{ url: string; publicId: string }> => {
    return new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
            { resource_type: 'auto' },
            (error, result) => {
                if (error) reject(error);
                else resolve({ url: result?.secure_url || '', publicId: result?.public_id || '' });
            }
        );
        streamifier.createReadStream(file.buffer).pipe(stream);
    });
};

export const deleteImage = (publicId: string): Promise<void> => {
    return cloudinary.uploader.destroy(publicId);
}; 