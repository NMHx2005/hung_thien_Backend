import mongoose from 'mongoose';
import { IService } from '../types/models';

const ServiceSchema = new mongoose.Schema<IService>(
    {
        title: {
            type: String,
            required: [true, 'Vui lòng nhập tiêu đề'],
            trim: true,
            maxlength: [100, 'Tiêu đề không được quá 100 ký tự']
        },
        description: {
            type: String,
            required: [true, 'Vui lòng nhập mô tả'],
            trim: true
        },
        content: {
            type: String,
            required: [true, 'Vui lòng nhập nội dung']
        },
        image: {
            type: String,
            required: [true, 'Vui lòng tải lên hình ảnh']
        },
        isActive: {
            type: Boolean,
            default: true
        }
    },
    {
        timestamps: true
    }
);

// Remove old slug index if it exists
ServiceSchema.pre('save', async function(next) {
    try {
        const indexes = await this.collection.getIndexes();
        if (indexes.slug_1) {
            await this.collection.dropIndex('slug_1');
        }
        next();
    } catch (error) {
        next();
    }
});

export default mongoose.model<IService>('Service', ServiceSchema, "services"); 