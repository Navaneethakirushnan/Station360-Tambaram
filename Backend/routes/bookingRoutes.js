
import express from 'express';

import {
  createBooking,
  getMyBookings,
  getBookingById,
  cancelBooking
} from '../controllers/bookingController.js';

import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// All booking routes require passenger authentication
router.use(protect);

// Create a simulated booking
router.post('/', createBooking);

// Get logged-in passenger's booking history
router.get('/my-bookings', getMyBookings);

// Get individual booking details
router.get('/:id', getBookingById);

// Cancel a simulated booking
router.put('/:id/cancel', cancelBooking);

export default router;
