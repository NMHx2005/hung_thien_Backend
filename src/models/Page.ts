import { IPage } from '../types/models';
import mongoose from 'mongoose';

const PageSchema = new mongoose.Schema<IPage>(
    {
        title: {
            type: String,
            required: [true, 'Vui lòng nhập tiêu đề'],
            trim: true,
            maxlength: [100, 'Tiêu đề không được quá 100 ký tự']
        },
        content: {
            type: String,
            required: [true, 'Vui lòng nhập nội dung']
        },
        slug: {
            type: String,
            required: [true, 'Vui lòng nhập slug'],
            unique: true,
            trim: true
        },
        metaTitle: {
            type: String,
            trim: true,
            maxlength: [100, 'Meta title không được quá 100 ký tự']
        },
        metaDescription: {
            type: String,
            trim: true,
            maxlength: [160, 'Meta description không được quá 160 ký tự']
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

export default mongoose.model<IPage>('Page', PageSchema, "pages");