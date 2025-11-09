import express from 'express';
import {
    submitContactForm,
    getContacts,
    getContact,
    updateContactStatus,
    deleteContact
} from '../controllers/contactController';
import { protect, authorize } from '../middlewares/authMiddleware';
import { validateContactInput } from '../middlewares/validation';

const router = express.Router();

// Public routes
router.post('/', validateContactInput, submitContactForm);

// Protected routes
router.use(protect);
router.get('/', authorize('admin'), getContacts);
router.get('/:id', authorize('admin'), getContact);
router.put('/:id', authorize('admin'), updateContactStatus);
router.delete('/:id', authorize('admin'), deleteContact);

export default router;