import express from 'express';
import {
  createOrder,
  verifyPayment,
} from '../controllers/paymentController.js';

import { protect } from '../middleware/auth.js';

const router = express.Router();

/**
 * @swagger
 * /api/payments/create-order:
 *   post:
 *     summary: Create Razorpay Order
 *     tags: [Payments]
 *     security:
 *       - bearerAuth: []
 */
router.post('/create-order', protect, createOrder);

/**
 * @swagger
 * /api/payments/verify:
 *   post:
 *     summary: Verify Razorpay Signature
 *     tags: [Payments]
 */
router.post('/verify', protect, verifyPayment);

export default router;
