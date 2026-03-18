import express from 'express';
import {
  getWishlist,
  toggleWishlistItem,
} from '../controllers/wishlistController.js';

import { protect } from '../middleware/auth.js';

const router = express.Router();

/**
 * @swagger
 * /api/wishlist:
 *   get:
 *     summary: Get logged in user's wishlist
 *     tags: [Wishlist]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of favorited properties
 */
router.route('/')
  .get(protect, getWishlist);

/**
 * @swagger
 * /api/wishlist/{propertyId}:
 *   post:
 *     summary: Toggle property in wishlist
 *     tags: [Wishlist]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: propertyId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Toggled wishlist status
 */
router.route('/:propertyId')
  .post(protect, toggleWishlistItem);

export default router;
