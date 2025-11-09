import express, { Router } from 'express';
import authRoutes from './authRoutes';
import pageRoutes from './pageRoutes';
import serviceRoutes from './serviceRoutes';
import contactRoutes from './contactRoutes';
import eventRoutes from './eventRoutes';
import { ROUTES } from '../utils/constants';

const router: Router = express.Router();

// Mount routes
router.use(ROUTES.AUTH.ROOT, authRoutes);
router.use(ROUTES.PAGES.ROOT, pageRoutes);
router.use(ROUTES.SERVICES.ROOT, serviceRoutes);
router.use(ROUTES.CONTACT.ROOT, contactRoutes);
router.use(ROUTES.EVENTS.ROOT, eventRoutes);

export default router;