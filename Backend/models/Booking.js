import mongoose from 'mongoose';
import crypto from 'crypto';

const passengerSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    age: {
      type: Number,
      required: true,
      min: 1,
      max: 120
    },
    gender: {
      type: String,
      enum: ['Male', 'Female', 'Other'],
      required: true
    }
  },
  { _id: false }
);

const bookingSchema = new mongoose.Schema(
  {
    bookingReference: {
      type: String,
      unique: true,
      default: () => `ST360-${crypto.randomBytes(5).toString('hex').toUpperCase()}`
    },

    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },

    train: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Train',
      required: true
    },

    trainNumber: {
      type: String,
      required: true
    },

    trainName: {
      type: String,
      required: true
    },

    source: {
      type: String,
      required: true,
      trim: true
    },

    destination: {
      type: String,
      required: true,
      trim: true
    },

    journeyDate: {
      type: Date,
      required: true
    },

    passengers: {
      type: [passengerSchema],
      required: true,
      validate: {
        validator: (passengers) =>
          passengers.length >= 1 && passengers.length <= 6,
        message: 'A booking must have between 1 and 6 passengers'
      }
    },

    bookingStatus: {
      type: String,
      enum: ['Confirmed', 'Cancelled'],
      default: 'Confirmed'
    },

    bookingType: {
      type: String,
      default: 'SIMULATED'
    },

    disclaimer: {
      type: String,
      default: 'SIMULATED – NOT VALID FOR TRAVEL'
    }
  },
  { timestamps: true }
);

const Booking = mongoose.model('Booking', bookingSchema);

export default Booking;