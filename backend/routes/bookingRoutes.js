import express from 'express';
import {
  createBooking,
  getMyBookings,
  getHostBookings,
} from '../controllers/bookingController.js';

import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

/**
 * @swagger
 * /api/bookings:
 *   post:
 *     summary: Create a booking
 *     tags: [Bookings]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - propertyId
 *               - checkInDate
 *               - checkOutDate
 *               - numberOfGuests
 *             properties:
 *               propertyId:
 *                 type: string
 *               checkInDate:
 *                 type: string
 *                 format: date-time
 *               checkOutDate:
 *                 type: string
 *                 format: date-time
 *               numberOfGuests:
 *                 type: integer
 *     responses:
 *       201:
 *         description: Successfully created booking
 */
router.route('/')
  .post(protect, createBooking);

/**
 * @swagger
 * /api/bookings/me:
 *   get:
 *     summary: Get logged in user bookings
 *     tags: [Bookings]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of user bookings
 */
router.route('/me')
  .get(protect, getMyBookings);

/**
 * @swagger
 * /api/bookings/host:
 *   get:
 *     summary: Get bookings for host properties
 *     tags: [Bookings]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of host's received bookings
 */
router.route('/host')
  .get(protect, authorize('host', 'admin'), getHostBookings);

export default router;
