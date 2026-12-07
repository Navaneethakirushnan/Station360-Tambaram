import mongoose from 'mongoose';

const trainSchema = new mongoose.Schema(
  {
    trainNumber: {
      type: String,
      required: true,
      unique: true,
      trim: true
    },
    trainName: {
      type: String,
      required: true,
      trim: true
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
    departure: {
      type: String,
      required: true
    },
    arrival: {
      type: String,
      required: true
    },
    platform: {
      type: String,
      required: true
    },
    journeyDuration: {
      type: String,
      required: true
    },
    intermediateStations: {
      type: [String],
      default: []
    },
    runningDays: {
      type: [String],
      required: true
    }
  },
  {
    timestamps: true
  }
);

const Train = mongoose.model('Train', trainSchema);

export default Train;