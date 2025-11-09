import express from 'express';
import multer from 'multer';
import {
    getServices,
    getService,
    createService,
    updateService,
    deleteService
} from '../controllers/serviceController';
import { protect, authorize } from '../middlewares/authMiddleware';
import { validateCreateService, validateUpdateService } from '../middlewares/validation';
import { uploadSingle } from '../middlewares/uploadCloud';

const router = express.Router();
const upload = multer();

// Public routes
router.get('/', getServices);
router.get('/:id', getService);

// Protected routes (admin only)
router.post(
    '/',
    protect,
    authorize('admin'),
    upload.single('image'),
    uploadSingle,
    validateCreateService,
    createService
);

router.patch(
    '/:id',
    protect,
    authorize('admin'),
    upload.single('image'),
    uploadSingle,
    validateUpdateService,
    updateService
);

router.delete('/:id', protect, authorize('admin'), deleteService);

export default router;