
import express from 'express';

import {
  getNearbyServices,
  getNearbyServiceById,
  createNearbyService,
  updateNearbyService,
  deleteNearbyService
} from '../controllers/nearbyServiceController.js';

import { protect, adminOnly } from '../middleware/authMiddleware.js';

const router = express.Router();

// Public routes
router.get('/', getNearbyServices);
router.get('/:id', getNearbyServiceById);

// Admin-only routes
router.post('/', protect, adminOnly, createNearbyService);
router.put('/:id', protect, adminOnly, updateNearbyService);
router.delete('/:id', protect, adminOnly, deleteNearbyService);

export default router;
