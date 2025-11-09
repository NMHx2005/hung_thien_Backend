import mongoose from 'mongoose';
import { IEvent } from '../types/models';

const EventSchema = new mongoose.Schema<IEvent>(
    {
        title: {
            type: String,
            required: [true, 'Vui lòng nhập tiêu đề'],
            trim: true,
            maxlength: [150, 'Tiêu đề không được quá 150 ký tự']
        },
        slug: {
            type: String,
            required: [true, 'Vui lòng nhập slug'],
            trim: true,
            lowercase: true,
            unique: true
        },
        excerpt: {
            type: String,
            trim: true,
            maxlength: [300, 'Mô tả ngắn không được quá 300 ký tự']
        },
        content: {
            type: String,
            required: [true, 'Vui lòng nhập nội dung']
        },
        image: {
            type: String,
            required: [true, 'Vui lòng tải lên hình ảnh']
        },
        categories: {
            type: [String],
            default: []
        },
        tags: {
            type: [String],
            default: []
        },
        location: {
            type: String,
            trim: true
        },
        eventDate: {
            type: Date
        },
        endDate: {
            type: Date
        },
        isFeatured: {
            type: Boolean,
            default: false
        },
        isPublished: {
            type: Boolean,
            default: true
        },
        publishedAt: {
            type: Date
        }
    },
    {
        timestamps: true
    }
);

EventSchema.pre('save', function(next) {
    if (this.isModified('isPublished')) {
        if (this.isPublished && !this.publishedAt) {
            this.publishedAt = new Date();
        }
        if (!this.isPublished) {
            this.publishedAt = undefined;
        }
    }
    next();
});

export default mongoose.model<IEvent>('Event', EventSchema, 'events');

