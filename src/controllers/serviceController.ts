import { Request, Response, NextFunction } from 'express';
import Service from '../models/Service';
import ApiError from '../utils/ApiError';
import { StatusCode } from '../utils/constants';
import { logger } from '../utils/logger';

// @desc    Get all services
// @route   GET /api/services
// @access  Public
export const getServices = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        // Lấy các tham số từ query string
        const { sort = 'createdAt', limit = 10, page = 1 } = req.query;

        // Chuyển đổi limit và page thành số
        const limitNum = parseInt(limit as string, 10) || 10; // Mặc định là 10 nếu không hợp lệ
        const pageNum = parseInt(page as string, 10) || 1;    // Mặc định là 1 nếu không hợp lệ

        // Tính toán số bản ghi cần bỏ qua (skip)
        const skip = (pageNum - 1) * limitNum;

        // Xây dựng truy vấn
        const query = Service.find()
            .sort({ [sort as string]: -1 }) // Sắp xếp theo ngày tạo mới nhất
            .skip(skip)                     // Bỏ qua các bản ghi trước đó
            .limit(limitNum);              // Giới hạn số bản ghi trả về

        // Thực thi truy vấn
        const services = await query;

        // Đếm tổng số bản ghi
        const total = await Service.countDocuments();

        res.status(StatusCode.OK).json({
            success: true,
            count: services.length,
            total,
            data: services,
            currentPage: pageNum,
            totalPages: Math.ceil(total / limitNum)
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Get single service
// @route   GET /api/services/:id
// @access  Public
export const getService = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        const service = await Service.findById(req.params.id);

        if (!service) {
            return next(new ApiError('Không tìm thấy dịch vụ', StatusCode.NOT_FOUND));
        }

        res.status(StatusCode.OK).json({
            success: true,
            data: service
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Create service
// @route   POST /api/services
// @access  Private
export const createService = async (req: Request, res: Response) => {
    try {
        const { title, description, content, isActive } = req.body;
        const image = req.body.image || '';

        const service = new Service({
            title,
            description,
            content,
            image,
            isActive: isActive === 'true'
        });

        await service.save();

        res.status(StatusCode.CREATED).json({
            success: true,
            data: service
        });
    } catch (error) {
        throw new ApiError('Không thể tạo dịch vụ', StatusCode.INTERNAL_SERVER);
    }
};

// @desc    Update service
// @route   PUT /api/services/:id
// @access  Private
export const updateService = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const { title, description, content, isActive } = req.body;
        const image = req.body.image;

        const updateData: any = {
            title,
            description,
            content,
            isActive: isActive === 'true'
        };

        if (image) {
            updateData.image = image;
        }

        const service = await Service.findByIdAndUpdate(
            id,
            updateData,
            { new: true }
        );

        if (!service) {
            throw new ApiError('Không tìm thấy dịch vụ', StatusCode.NOT_FOUND);
        }

        res.json({
            success: true,
            data: service
        });
    } catch (error) {
        throw new ApiError('Không thể cập nhật dịch vụ', StatusCode.INTERNAL_SERVER);
    }
};

// @desc    Delete service
// @route   DELETE /api/services/:id
// @access  Private
export const deleteService = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        const service = await Service.findById(req.params.id);

        if (!service) {
            return next(new ApiError('Không tìm thấy dịch vụ', StatusCode.NOT_FOUND));
        }

        // Delete service
        await service.deleteOne();

        res.status(StatusCode.OK).json({
            success: true,
            data: {}
        });
    } catch (error) {
        next(error);
    }
}; 