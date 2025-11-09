import { Request, Response, NextFunction } from 'express';
import User from '../models/User';
import ApiError from '../utils/ApiError';
import { StatusCode } from '../utils/constants';
import { logger } from '../utils/logger';
import crypto from 'crypto';
import jwt from 'jsonwebtoken';
import { sendEmail } from '../services/emailService';
import { ACCESS_TOKEN_EXPIRES, REFRESH_TOKEN_EXPIRES } from '../utils/constants';


// Generate JWT Token
const generateToken = (id: string, expiresIn: string): string => {
    const secret = process.env.JWT_SECRET;
    if (!secret) {
        throw new Error('JWT_SECRET is not defined');
    }
    return jwt.sign(
        { id },
        secret as jwt.Secret,
        { expiresIn } as jwt.SignOptions
    );
};

// Generate refresh token
const generateRefreshToken = (): string => {
    return crypto.randomBytes(40).toString('hex');
};

// @desc    Register user
// @route   POST /api/auth/register
// @access  Public
export const register = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        const { name, email, password } = req.body;

        // Create user
        const user = await User.create({
            name,
            email,
            password
        });

        // Generate tokens
        const accessToken = generateToken(user._id.toString(), ACCESS_TOKEN_EXPIRES);
        const refreshToken = generateRefreshToken();
        const refreshTokenExpire = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000); // 30 days

        // Save refresh token
        user.refreshToken = refreshToken;
        user.refreshTokenExpire = refreshTokenExpire;
        await user.save();

        res.status(StatusCode.CREATED).json({
            success: true,
            accessToken,
            refreshToken
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Login user
// @route   POST /api/auth/login
// @access  Public
export const login = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        const { email, password } = req.body;

        // Check if email and password are provided
        if (!email || !password) {
            return next(new ApiError('Vui lòng cung cấp email và mật khẩu', StatusCode.BAD_REQUEST));
        }

        // Check for user
        const user = await User.findOne({ email }).select('+password');
        if (!user) {
            return next(new ApiError('Email hoặc mật khẩu không đúng', StatusCode.UNAUTHORIZED));
        }

        // Check if password matches
        const isMatch = await user.comparePassword(password);
        if (!isMatch) {
            return next(new ApiError('Email hoặc mật khẩu không đúng', StatusCode.UNAUTHORIZED));
        }

        // Generate tokens
        const accessToken = generateToken(user._id, ACCESS_TOKEN_EXPIRES);
        const refreshToken = generateRefreshToken();
        const refreshTokenExpire = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000); // 30 days

        // Save refresh token
        user.refreshToken = refreshToken;
        user.refreshTokenExpire = refreshTokenExpire;
        user.lastLogin = new Date();
        await user.save();

        res.status(StatusCode.OK).json({
            success: true,
            accessToken,
            refreshToken
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Refresh token
// @route   POST /api/auth/refresh-token
// @access  Public
export const refreshToken = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        const { refreshToken } = req.body;

        if (!refreshToken) {
            return next(new ApiError('Refresh token không được cung cấp', StatusCode.BAD_REQUEST));
        }

        const user = await User.findOne({
            refreshToken,
            refreshTokenExpire: { $gt: Date.now() }
        });

        if (!user) {
            return next(new ApiError('Refresh token không hợp lệ hoặc đã hết hạn', StatusCode.UNAUTHORIZED));
        }

        // Generate new tokens
        const newAccessToken = generateToken(user._id, ACCESS_TOKEN_EXPIRES);
        const newRefreshToken = generateRefreshToken();
        const refreshTokenExpire = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000); // 30 days

        // Save new refresh token
        user.refreshToken = newRefreshToken;
        user.refreshTokenExpire = refreshTokenExpire;
        await user.save();

        res.status(StatusCode.OK).json({
            success: true,
            accessToken: newAccessToken,
            refreshToken: newRefreshToken
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Get current logged in user
// @route   GET /api/auth/me
// @access  Private
export const getMe = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        const user = await User.findById(req.user?._id);

        res.status(StatusCode.OK).json({
            success: true,
            data: user
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Update user details
// @route   PUT /api/auth/update-details
// @access  Private
export const updateDetails = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        const fieldsToUpdate = {
            name: req.body.name,
            email: req.body.email
        };

        const user = await User.findByIdAndUpdate(req.user?._id, fieldsToUpdate, {
            new: true,
            runValidators: true
        });

        res.status(StatusCode.OK).json({
            success: true,
            data: user
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Update password
// @route   PUT /api/auth/update-password
// @access  Private
export const updatePassword = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        const user = await User.findById(req.user?._id).select('+password');

        // Check current password
        if (!(await user?.comparePassword(req.body.currentPassword))) {
            return next(new ApiError('Mật khẩu hiện tại không đúng', StatusCode.UNAUTHORIZED));
        }

        user!.password = req.body.newPassword;
        await user!.save();

        // Generate token
        const token = generateToken(user!._id, ACCESS_TOKEN_EXPIRES);

        res.status(StatusCode.OK).json({
            success: true,
            token
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Forgot password
// @route   POST /api/auth/forgot-password
// @access  Public
export const forgotPassword = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        const user = await User.findOne({ email: req.body.email });

        if (!user) {
            return next(new ApiError('Không tìm thấy người dùng với email này', StatusCode.NOT_FOUND));
        }

        // Get reset token
        const resetToken = crypto.randomBytes(20).toString('hex');
        user.resetPasswordToken = crypto
            .createHash('sha256')
            .update(resetToken)
            .digest('hex');
        user.resetPasswordExpire = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes
        await user.save({ validateBeforeSave: false });

        // Create reset URL
        const resetUrl = `${req.protocol}://${req.get('host')}/api/auth/reset-password/${resetToken}`;

        const message = `Bạn đang yêu cầu đặt lại mật khẩu. Vui lòng gửi một PUT request đến: \n\n ${resetUrl}`;

        try {
            await sendEmail({
                email: user.email,
                subject: 'Đặt lại mật khẩu',
                message
            });

            res.status(StatusCode.OK).json({
                success: true,
                message: 'Email đã được gửi'
            });
        } catch (error) {
            user.resetPasswordToken = undefined;
            user.resetPasswordExpire = undefined;
            await user.save({ validateBeforeSave: false });

            return next(new ApiError('Email không thể gửi', StatusCode.INTERNAL_SERVER));
        }
    } catch (error) {
        next(error);
    }
};

// @desc    Reset password
// @route   PUT /api/auth/reset-password/:resetToken
// @access  Public
export const resetPassword = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        // Get hashed token
        const resetPasswordToken = crypto
            .createHash('sha256')
            .update(req.params.resetToken)
            .digest('hex');

        const user = await User.findOne({
            resetPasswordToken,
            resetPasswordExpire: { $gt: Date.now() }
        });

        if (!user) {
            return next(new ApiError('Token không hợp lệ hoặc đã hết hạn', StatusCode.BAD_REQUEST));
        }

        // Set new password
        user.password = req.body.password;
        user.resetPasswordToken = undefined;
        user.resetPasswordExpire = undefined;
        await user.save();

        // Generate token
        const token = generateToken(user._id, ACCESS_TOKEN_EXPIRES);

        res.status(StatusCode.OK).json({
            success: true,
            token
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Logout user
// @route   POST /api/auth/logout
// @access  Private
export const logout = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        const user = await User.findById(req.user?._id);
        if (user) {
            user.refreshToken = undefined;
            user.refreshTokenExpire = undefined;
            await user.save();
        }

        res.status(StatusCode.OK).json({
            success: true,
            message: 'Đăng xuất thành công'
        });
    } catch (error) {
        next(error);
    }
};

// @route   GET /api/auth/users
// @desc    Get all users
export const getUsers = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        const { page = 1, limit = 10, search = '' } = req.query;
        const skip = (Number(page) - 1) * Number(limit);

        const query = search
            ? {
                $or: [
                    { name: { $regex: search, $options: 'i' } },
                    { email: { $regex: search, $options: 'i' } }
                ]
            }
            : {};

        const users = await User.find(query)
            .select('-password -resetPasswordToken -resetPasswordExpire')
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(Number(limit));

        const total = await User.countDocuments(query);

        res.status(StatusCode.OK).json({
            success: true,
            count: users.length,
            total,
            data: users
        });
    } catch (error) {
        next(error);
    }
};

// @route   POST /api/auth/users
// @desc    Create new user (admin only)
export const createUser = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        const { name, email, password, role } = req.body;

        // Check if user exists
        const userExists = await User.findOne({ email });
        if (userExists) {
            return next(new ApiError('Email đã tồn tại', StatusCode.BAD_REQUEST));
        }

        // Create user
        await User.create({
            name,
            email,
            password,
            role: role || 'user' // Default role is 'user' if not specified
        });

        res.status(StatusCode.CREATED).json({
            success: true,
            message: 'Tạo người dùng thành công'
        });
    } catch (error) {
        next(error);
    }
}; 