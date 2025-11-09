import express from 'express';
import multer from 'multer';
import {
    getEvents,
    getEventById,
    getEventBySlug,
    createEvent,
    updateEvent,
    deleteEvent
} from '../controllers/eventController';
import { protect, authorize } from '../middlewares/authMiddleware';
import { createUploadSingle } from '../middlewares/uploadCloud';
import { validateCreateEvent, validateUpdateEvent } from '../middlewares/validation';

const router = express.Router();
const upload = multer();

// Public routes
router.get('/', getEvents);
router.get('/slug/:slug', getEventBySlug);
router.get('/:id', getEventById);

// Protected routes (admin only)
router.use(protect);
router.use(authorize('admin'));

router.post(
    '/',
    upload.single('image'),
    createUploadSingle('events'),
    validateCreateEvent,
    createEvent
);

router.patch(
    '/:id',
    upload.single('image'),
    createUploadSingle('events'),
    validateUpdateEvent,
    updateEvent
);

router.delete('/:id', deleteEvent);

export default router;

