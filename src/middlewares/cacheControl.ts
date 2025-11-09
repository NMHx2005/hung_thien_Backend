import { Request, Response, NextFunction } from 'express';

// Middleware to set cache control headers
export const cacheControl = (
    maxAge: number = 3600 // Default 1 hour
) => {
    return (req: Request, res: Response, next: NextFunction): void => {
        // Set Cache-Control header
        res.set('Cache-Control', `public, max-age=${maxAge}`);
        next();
    };
};

// No-cache middleware
export const noCache = (req: Request, res: Response, next: NextFunction): void => {
    // Set headers to prevent caching
    res.set('Cache-Control', 'no-store, no-cache, must-revalidate, private');
    res.set('Pragma', 'no-cache');
    res.set('Expires', '0');
    next();
};