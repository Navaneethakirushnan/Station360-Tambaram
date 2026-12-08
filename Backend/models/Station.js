import mongoose from 'mongoose';

const stationSchema = new mongoose.Schema(
  {
    stationName: {
      type: String,
      required: true,
      trim: true
    },
    stationCode: {
      type: String,
      required: true,
      trim: true,
      uppercase: true
    },
    city: {
      type: String,
      required: true,
      trim: true
    },
    state: {
      type: String,
      required: true,
      trim: true
    },
    description: {
      type: String,
      default: ''
    },
    numberOfPlatforms: {
      type: Number,
      min: 0
    },
    stationType: {
      type: String,
      default: ''
    },
    address: {
      type: String,
      default: ''
    },
    source: {
      type: String,
      default: ''
    },
    lastVerifiedAt: {
      type: Date
    }
  },
  { timestamps: true }
);

const Station = mongoose.model('Station', stationSchema);

export default Station;