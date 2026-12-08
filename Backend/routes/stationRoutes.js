
import express from 'express';

import {
  getStation,
  createStation,
  updateStation
} from '../controllers/stationController.js';

import { protect, adminOnly } from '../middleware/authMiddleware.js';

const router = express.Router();

// Public route
router.get('/', getStation);

// Admin-only routes
router.post('/', protect, adminOnly, createStation);
router.put('/', protect, adminOnly, updateStation);

export default router;
