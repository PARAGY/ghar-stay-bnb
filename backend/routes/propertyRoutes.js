import express from 'express';
import {
  getProperties,
  getProperty,
  createProperty,
  updateProperty,
  deleteProperty,
} from '../controllers/propertyController.js';

import { protect, authorize } from '../middleware/auth.js';
import { upload } from '../middleware/upload.js';

const router = express.Router();

/**
 * @swagger
 * /api/properties:
 *   get:
 *     summary: Get all properties with optional filtering, sorting, and pagination
 *     tags: [Properties]
 *     parameters:
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *         description: Search keyword
 *       - in: query
 *         name: pricePerNight[lte]
 *         schema:
 *           type: integer
 *         description: Max price
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *         description: Page number
 *     responses:
 *       200:
 *         description: List of properties
 */
router.route('/')
  .get(getProperties)
  .post(protect, authorize('host', 'admin'), upload.array('images', 10), createProperty);

/**
 * @swagger
 * /api/properties/{id}:
 *   get:
 *     summary: Get a single property by ID
 *     tags: [Properties]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Property data
 */
router.route('/:id')
  .get(getProperty)
  .put(protect, authorize('host', 'admin'), upload.array('images', 10), updateProperty)
  .delete(protect, authorize('host', 'admin'), deleteProperty);

export default router;
