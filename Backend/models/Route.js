import mongoose from 'mongoose';

const routeSchema = new mongoose.Schema(
  {
    routeName: {
      type: String,
      required: true,
      trim: true
    },
    direction: {
      type: String,
      enum: ['North', 'South', 'East', 'West', 'Other'],
      default: 'Other'
    },
    destination: {
      type: String,
      required: true,
      trim: true
    },
    intermediateStations: {
      type: [String],
      default: []
    },
    transportModes: {
      type: [String],
      default: ['Train']
    },
    description: {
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

const Route = mongoose.model('Route', routeSchema);

export default Route;