import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { promisify } from 'util';
import User from '../models/User';
import ApiError from '../utils/ApiError';
import { IUser } from '../types/models';
import { logger } from '../utils/logger';
import { StatusCode } from '../utils/constants';

// Extend Express Request interface to include user
declare global {
    namespace Express {
        interface Request {
            user?: IUser;
        }
    }
}

// Protect routes
export const protect = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        const token = req.headers.authorization?.split(' ')[1];
        if (!token) {
            return next(new ApiError('Vui lòng đăng nhập', StatusCode.UNAUTHORIZED));
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET as string) as { id: string };
        const user = await User.findById(decoded.id);
        if (!user) {
            return next(new ApiError('Người dùng không tồn tại', StatusCode.UNAUTHORIZED));
        }

        req.user = user;
        next();
    } catch (error) {
        next(new ApiError('Token không hợp lệ', StatusCode.UNAUTHORIZED));
    }
};

// Grant access to specific roles
export const authorize = (...roles: string[]) => {
    return (req: Request, res: Response, next: NextFunction): void => {
        if (!req.user) {
            return next(
                new ApiError('Không được phép truy cập. Vui lòng đăng nhập', StatusCode.UNAUTHORIZED)
            );
        }

        if (!roles.includes(req.user.role)) {
            return next(
                new ApiError('Vai trò của bạn không được phép thực hiện hành động này', StatusCode.FORBIDDEN)
            );
        }
        next();
    };
};