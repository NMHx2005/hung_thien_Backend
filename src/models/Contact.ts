import mongoose, { Schema } from 'mongoose';
import { IContact } from '../types/models';

const ContactSchema = new Schema<IContact>({
    name: {
        type: String,
        required: [true, 'Vui lòng nhập tên'],
        trim: true,
        maxlength: [50, 'Tên không được quá 50 ký tự']
    },
    email: {
        type: String,
        required: [true, 'Vui lòng nhập email'],
        match: [
            /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
            'Vui lòng nhập email hợp lệ'
        ]
    },
    message: {
        type: String,
        required: [true, 'Vui lòng nhập tin nhắn'],
        trim: true
    },
    status: {
        type: String,
        enum: ['pending', 'read', 'replied'],
        default: 'pending'
    }
}, {
    timestamps: true,
    versionKey: '__v'
});

export default mongoose.model<IContact>('Contact', ContactSchema, "contacts"); 