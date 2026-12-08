
import express from 'express';

import {
  createBooking,
  getMyBookings,
  getBookingById,
  cancelBooking,
  getAllBookings
} from '../controllers/bookingController.js';

import {
  protect,
  adminOnly
} from '../middleware/authMiddleware.js';

const router = express.Router();

// All booking routes require authentication
router.use(protect);

// Admin: Get all passenger bookings
router.get('/admin/all', adminOnly, getAllBookings);

// Passenger: Create a simulated booking
router.post('/', createBooking);

// Passenger: Get personal booking history
router.get('/my-bookings', getMyBookings);

// Passenger: Get individual booking details
router.get('/:id', getBookingById);

// Passenger: Cancel own simulated booking
router.put('/:id/cancel', cancelBooking);

export default router;
