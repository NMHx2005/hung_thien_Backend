import { Request, Response, NextFunction } from 'express';
import ApiError from '../utils/ApiError';
import { StatusCode } from '../utils/constants';
import { logger } from '../utils/logger';

// Error handling middleware
export const errorHandler = (
    err: Error,
    req: Request,
    res: Response,
    next: NextFunction
): void => {
    let error = { ...err };
    error.message = err.message;

    // Log error
    logger.error(`${err.name}: ${err.message}`);

    // Mongoose bad ObjectId
    if (err.name === 'CastError') {
        const message = 'Resource not found';
        error = new ApiError(message, StatusCode.NOT_FOUND);
    }

    // Mongoose duplicate key
    if (err.name === 'MongoError' && (err as any).code === 11000) {
        const message = 'Duplicate field value entered';
        error = new ApiError(message, StatusCode.BAD_REQUEST);
    }

    // Mongoose validation error
    if (err.name === 'ValidationError') {
        const message = Object.values((err as any).errors).map((val: any) => val.message);
        error = new ApiError(message.join(', '), StatusCode.BAD_REQUEST);
    }

    // JWT errors
    if (err.name === 'JsonWebTokenError') {
        const message = 'Not authorized to access this route';
        error = new ApiError(message, StatusCode.UNAUTHORIZED);
    }

    if (err.name === 'TokenExpiredError') {
        const message = 'Token expired, please login again';
        error = new ApiError(message, StatusCode.UNAUTHORIZED);
    }

    res.status((error as ApiError).statusCode || StatusCode.INTERNAL_SERVER).json({
        success: false,
        error: error.message || 'Server Error'
    });
};