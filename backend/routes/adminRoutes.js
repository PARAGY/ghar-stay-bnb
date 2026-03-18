import express from 'express';
import {
  getAnalytics,
  getUsers,
  deleteUser,
  deleteAdminProperty,
  updatePropertyStatus
} from '../controllers/adminController.js';

import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

router.use(protect);
router.use(authorize('admin')); // All routes below are admin only

/**
 * @swagger
 * /api/admin/analytics:
 *   get:
 *     summary: Get platform analytics
 *     tags: [Admin]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Platform statistics
 */
router.get('/analytics', getAnalytics);

/**
 * @swagger
 * /api/admin/users:
 *   get:
 *     summary: Get all users
 *     tags: [Admin]
 */
router.get('/users', getUsers);

/**
 * @swagger
 * /api/admin/users/{id}:
 *   delete:
 *     summary: Delete user
 *     tags: [Admin]
 */
router.delete('/users/:id', deleteUser);

/**
 * @swagger
 * /api/admin/properties/{id}:
 *   delete:
 *     summary: Delete property
 *     tags: [Admin]
 */
router.delete('/properties/:id', deleteAdminProperty);

/**
 * @swagger
 * /api/admin/properties/{id}/status:
 *   put:
 *     summary: Update property approval status
 *     tags: [Admin]
 */
router.put('/properties/:id/status', updatePropertyStatus);

export default router;
