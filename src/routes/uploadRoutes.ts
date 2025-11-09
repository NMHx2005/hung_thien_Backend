import express from 'express';
import { uploadFile, deleteFile } from '../controllers/uploadController';
import { protect, authorize } from '../middlewares/authMiddleware';
import { upload } from '../middlewares/uploadMiddleware';

const router = express.Router();

// Protected routes (Admin only)
router.post('/', protect, authorize('admin'), upload.single('file'), uploadFile);
router.delete('/:publicId', protect, authorize('admin'), deleteFile);

export default router; 