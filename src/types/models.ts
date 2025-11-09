import { Document } from 'mongoose';

export interface IUser extends Document {
    _id: string;
    name: string;
    email: string;
    password: string;
    role: 'admin' | 'user';
    resetPasswordToken?: string;
    resetPasswordExpire?: Date;
    refreshToken?: string;
    refreshTokenExpire?: Date;
    lastLogin?: Date;
    loginAttempts?: number;
    lockUntil?: Date;
    createdAt?: Date;
    updatedAt?: Date;
    comparePassword(candidatePassword: string): Promise<boolean>;
}

export interface IPage extends Document {
    title: string;
    content: string;
    slug: string;
    metaTitle?: string;
    metaDescription?: string;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
}

export interface IService extends Document {
    title: string;
    description: string;
    content: string;
    image: string;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
}

export interface IEvent extends Document {
    title: string;
    slug: string;
    excerpt?: string;
    content: string;
    image: string;
    categories: string[];
    tags: string[];
    location?: string;
    eventDate?: Date;
    endDate?: Date;
    isFeatured: boolean;
    isPublished: boolean;
    publishedAt?: Date;
    createdAt: Date;
    updatedAt: Date;
}

export interface IContact extends Document {
    name: string;
    email: string;
    phone: string;
    message: string;
    status: 'pending' | 'read' | 'replied';
    createdAt: Date;
    updatedAt: Date;
}