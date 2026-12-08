
import mongoose from 'mongoose';
import Booking from '../models/Booking.js';
import Train from '../models/Train.js';

// Create a simulated booking
export const createBooking = async (req, res, next) => {
  try {
    const {
      trainId,
      source,
      destination,
      journeyDate,
      passengers
    } = req.body;

    if (!trainId || !source || !destination || !journeyDate || !passengers) {
      return res.status(400).json({
        success: false,
        message: 'Train, journey details and passenger information are required'
      });
    }

    if (!mongoose.isValidObjectId(trainId)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid train ID'
      });
    }

    if (!Array.isArray(passengers) || passengers.length < 1 || passengers.length > 6) {
      return res.status(400).json({
        success: false,
        message: 'A booking must contain between 1 and 6 passengers'
      });
    }

    const parsedDate = new Date(journeyDate);

    if (Number.isNaN(parsedDate.getTime())) {
      return res.status(400).json({
        success: false,
        message: 'Invalid journey date'
      });
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const selectedDate = new Date(parsedDate);
    selectedDate.setHours(0, 0, 0, 0);

    if (selectedDate < today) {
      return res.status(400).json({
        success: false,
        message: 'Journey date cannot be in the past'
      });
    }

    const train = await Train.findById(trainId);

    if (!train) {
      return res.status(404).json({
        success: false,
        message: 'Selected train not found'
      });
    }

    const cleanSource = source.trim();
    const cleanDestination = destination.trim();

    if (
      !cleanSource ||
      !cleanDestination ||
      cleanSource.toLowerCase() === cleanDestination.toLowerCase()
    ) {
      return res.status(400).json({
        success: false,
        message: 'Enter valid and different source and destination stations'
      });
    }

    const cleanPassengers = passengers.map((passenger) => ({
      name: String(passenger.name || '').trim(),
      age: Number(passenger.age),
      gender: passenger.gender
    }));

    const invalidPassenger = cleanPassengers.some((passenger) =>
      !passenger.name ||
      !Number.isInteger(passenger.age) ||
      passenger.age < 1 ||
      passenger.age > 120 ||
      !['Male', 'Female', 'Other'].includes(passenger.gender)
    );

    if (invalidPassenger) {
      return res.status(400).json({
        success: false,
        message: 'Check passenger names, ages and gender selections'
      });
    }

    const booking = await Booking.create({
      user: req.user.id,
      train: train._id,
      trainNumber: train.trainNumber,
      trainName: train.trainName,
      source: cleanSource,
      destination: cleanDestination,
      journeyDate: parsedDate,
      passengers: cleanPassengers
    });

    res.status(201).json({
      success: true,
      message: 'Simulated booking created successfully',
      data: booking
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: 'Booking reference conflict. Please try again.'
      });
    }

    next(error);
  }
};

// Get all bookings belonging to the logged-in passenger
export const getMyBookings = async (req, res, next) => {
  try {
    const bookings = await Booking.find({
      user: req.user.id
    })
      .populate('train', 'trainNumber trainName source destination')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: bookings.length,
      data: bookings
    });
  } catch (error) {
    next(error);
  }
};

// Get one booking belonging to the logged-in passenger
export const getBookingById = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid booking ID'
      });
    }

    const booking = await Booking.findOne({
      _id: req.params.id,
      user: req.user.id
    }).populate('train', 'trainNumber trainName source destination');

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found'
      });
    }

    res.status(200).json({
      success: true,
      data: booking
    });
  } catch (error) {
    next(error);
  }
};

// Cancel a simulated booking
export const cancelBooking = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid booking ID'
      });
    }

    const booking = await Booking.findOne({
      _id: req.params.id,
      user: req.user.id
    });

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found'
      });
    }

    if (booking.bookingStatus === 'Cancelled') {
      return res.status(400).json({
        success: false,
        message: 'This booking has already been cancelled'
      });
    }

    booking.bookingStatus = 'Cancelled';
    await booking.save();

    res.status(200).json({
      success: true,
      message: 'Simulated booking cancelled successfully',
      data: booking
    });
  } catch (error) {
    next(error);
  }
};

// Get all bookings for the admin dashboard
export const getAllBookings = async (req, res, next) => {
  try {
    const bookings = await Booking.find()
      .populate('user', 'username email')
      .populate('train', 'trainNumber trainName source destination')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: bookings.length,
      data: bookings
    });
  } catch (error) {
    next(error);
  }
};
