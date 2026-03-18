import express from 'express';
import {
  getReviews,
  addReview,
} from '../controllers/reviewController.js';

import { protect } from '../middleware/auth.js';

// Merge params to allow /api/properties/:propertyId/reviews
const router = express.Router({ mergeParams: true });

/**
 * @swagger
 * /api/properties/{propertyId}/reviews:
 *   get:
 *     summary: Get reviews for a property
 *     tags: [Reviews]
 *     parameters:
 *       - in: path
 *         name: propertyId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: List of reviews
 *   post:
 *     summary: Add a review for a property
 *     tags: [Reviews]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: propertyId
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - rating
 *               - comment
 *             properties:
 *               rating:
 *                 type: integer
 *                 minimum: 1
 *                 maximum: 5
 *               comment:
 *                 type: string
 *     responses:
 *       201:
 *         description: Review added
 */
router.route('/')
  .get(getReviews)
  .post(protect, addReview);

export default router;
