import express from 'express';
import {
    register,
    login,
    getMe,
    updateDetails,
    updatePassword,
    forgotPassword,
    resetPassword,
    logout,
    refreshToken,
    getUsers,
    createUser
} from '../controllers/authController';
import { protect, authorize } from '../middlewares/authMiddleware';
import { validateRegister, validateLogin, validatePasswordReset } from '../middlewares/validation';

const router = express.Router();

// Public routes
router.post('/register', validateRegister, register);
router.post('/login', validateLogin, login);
router.post('/refresh-token', refreshToken);
router.post('/forgot-password', forgotPassword);
router.put('/reset-password/:resetToken', validatePasswordReset, resetPassword);

// Protected routes
router.get('/me', protect, getMe);
router.put('/update-details', protect, updateDetails);
router.put('/update-password', protect, updatePassword);
router.post('/logout', protect, logout);

// Admin routes
router.get('/users', protect, authorize('admin'), getUsers);
router.post('/users', protect, authorize('admin'), createUser);

export default router;