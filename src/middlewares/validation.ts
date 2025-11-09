import { Request, Response, NextFunction } from 'express';
import { body, validationResult, ValidationChain } from 'express-validator';
import { StatusCode } from '../utils/constants';
import ApiError from '../utils/ApiError';

// Validation error handler
export const validateRequest = (req: Request, res: Response, next: NextFunction): void | Response => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(StatusCode.BAD_REQUEST).json({
            success: false,
            errors: errors.array()
        });
    }
    next();
};

// User registration validation
export const validateRegister: ValidationChain[] = [
    body('name').trim().notEmpty().withMessage('Vui lòng nhập họ tên'),
    body('email').isEmail().withMessage('Email không hợp lệ'),
    body('password')
        .isLength({ min: 6 })
        .withMessage('Mật khẩu phải có ít nhất 6 ký tự'),
    body('confirmPassword').custom((value, { req }) => {
        if (value !== req.body.password) {
            throw new Error('Mật khẩu xác nhận không khớp');
        }
        return true;
    })
];

// User login validation
export const validateLogin: ValidationChain[] = [
    body('email').isEmail().withMessage('Email không hợp lệ'),
    body('password').notEmpty().withMessage('Vui lòng nhập mật khẩu')
];

// Password reset validation
export const validatePasswordReset: ValidationChain[] = [
    body('password')
        .isLength({ min: 6 })
        .withMessage('Mật khẩu phải có ít nhất 6 ký tự'),
    body('confirmPassword').custom((value, { req }) => {
        if (value !== req.body.password) {
            throw new Error('Mật khẩu xác nhận không khớp');
        }
        return true;
    })
];

// Page validation
export const validatePageInput: ValidationChain[] = [
    body('title')
        .trim()
        .notEmpty()
        .withMessage('Vui lòng nhập tiêu đề')
        .isLength({ max: 100 })
        .withMessage('Tiêu đề không được quá 100 ký tự'),
    body('content')
        .trim()
        .notEmpty()
        .withMessage('Vui lòng nhập nội dung'),
    body('slug')
        .trim()
        .notEmpty()
        .withMessage('Vui lòng nhập slug'),
    body('metaTitle')
        .optional()
        .trim()
        .isLength({ max: 100 })
        .withMessage('Meta title không được quá 100 ký tự'),
    body('metaDescription')
        .optional()
        .trim()
        .isLength({ max: 160 })
        .withMessage('Meta description không được quá 160 ký tự'),
    body('isActive')
        .optional()
        .isBoolean()
        .withMessage('Trạng thái không hợp lệ')
];

// Service validation
export const validateCreateService = [
    body('title').notEmpty().withMessage('Vui lòng nhập tiêu đề'),
    body('description').notEmpty().withMessage('Vui lòng nhập mô tả'),
    body('content').notEmpty().withMessage('Vui lòng nhập nội dung'),
    body('isActive').optional().isBoolean().withMessage('Trạng thái không hợp lệ'),
    validateRequest
];

export const validateUpdateService = [
    body('title').optional().notEmpty().withMessage('Vui lòng nhập tiêu đề'),
    body('description').optional().notEmpty().withMessage('Vui lòng nhập mô tả'),
    body('content').optional().notEmpty().withMessage('Vui lòng nhập nội dung'),
    body('isActive').optional().isBoolean().withMessage('Trạng thái không hợp lệ'),
    validateRequest
];

// Event validation
export const validateCreateEvent = [
    body('title').notEmpty().withMessage('Vui lòng nhập tiêu đề'),
    body('slug')
        .notEmpty()
        .withMessage('Vui lòng nhập slug')
        .matches(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
        .withMessage('Slug chỉ được chứa chữ thường, số và dấu gạch ngang'),
    body('content').notEmpty().withMessage('Vui lòng nhập nội dung'),
    body('image').notEmpty().withMessage('Vui lòng tải lên hình ảnh'),
    body('categories')
        .optional()
        .custom((value) => {
            if (Array.isArray(value)) return true;
            if (typeof value === 'string') return true;
            throw new Error('Danh mục không hợp lệ');
        }),
    body('tags')
        .optional()
        .custom((value) => {
            if (Array.isArray(value)) return true;
            if (typeof value === 'string') return true;
            throw new Error('Tags không hợp lệ');
        }),
    body('eventDate')
        .optional()
        .isISO8601()
        .withMessage('Ngày sự kiện không hợp lệ'),
    body('endDate')
        .optional()
        .isISO8601()
        .withMessage('Ngày kết thúc không hợp lệ'),
    body('isFeatured')
        .optional()
        .isBoolean()
        .withMessage('Giá trị nổi bật không hợp lệ'),
    body('isPublished')
        .optional()
        .isBoolean()
        .withMessage('Trạng thái xuất bản không hợp lệ'),
    validateRequest
];

export const validateUpdateEvent = [
    body('title').optional().notEmpty().withMessage('Vui lòng nhập tiêu đề'),
    body('slug')
        .optional()
        .matches(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
        .withMessage('Slug chỉ được chứa chữ thường, số và dấu gạch ngang'),
    body('content').optional().notEmpty().withMessage('Vui lòng nhập nội dung'),
    body('categories')
        .optional()
        .custom((value) => {
            if (Array.isArray(value)) return true;
            if (typeof value === 'string') return true;
            throw new Error('Danh mục không hợp lệ');
        }),
    body('tags')
        .optional()
        .custom((value) => {
            if (Array.isArray(value)) return true;
            if (typeof value === 'string') return true;
            throw new Error('Tags không hợp lệ');
        }),
    body('eventDate')
        .optional()
        .isISO8601()
        .withMessage('Ngày sự kiện không hợp lệ'),
    body('endDate')
        .optional()
        .isISO8601()
        .withMessage('Ngày kết thúc không hợp lệ'),
    body('isFeatured')
        .optional()
        .isBoolean()
        .withMessage('Giá trị nổi bật không hợp lệ'),
    body('isPublished')
        .optional()
        .isBoolean()
        .withMessage('Trạng thái xuất bản không hợp lệ'),
    validateRequest
];

// Contact form validation
export const validateContactInput: ValidationChain[] = [
    body('name').trim().notEmpty().withMessage('Vui lòng nhập họ tên'),
    body('email').isEmail().withMessage('Email không hợp lệ'),
    body('phone').trim().notEmpty().withMessage('Vui lòng nhập số điện thoại'),
    body('message').trim().notEmpty().withMessage('Vui lòng nhập nội dung tin nhắn')
];

export const validatePage = [
    body('title').notEmpty().withMessage('Vui lòng nhập tiêu đề'),
    body('slug').notEmpty().withMessage('Vui lòng nhập slug'),
    body('content').notEmpty().withMessage('Vui lòng nhập nội dung'),
    (req: Request, res: Response, next: NextFunction) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }
        next();
    }
];