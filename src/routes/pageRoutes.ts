import express from 'express';
import {
    getPages,
    getPage,
    createPage,
    updatePage,
    deletePage,
    getPageBySlug
} from '../controllers/pageController';
import { protect, authorize } from '../middlewares/authMiddleware';
import { validatePageInput } from '../middlewares/validation';

const router = express.Router();

// Public routes
router.get('/', getPages);
router.get('/:id', getPage);
router.get('/slug/:slug', getPageBySlug);

// Protected routes (require authentication)
router.use(protect);

// Admin routes (require admin role)
router.use(authorize('admin'));

router.post('/', validatePageInput, createPage);
router.put('/:id', validatePageInput, updatePage);
router.delete('/:id', deletePage);

export default router;