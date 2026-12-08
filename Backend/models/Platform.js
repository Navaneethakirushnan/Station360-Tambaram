import mongoose from 'mongoose';

const platformSchema = new mongoose.Schema(
  {
    platformNumber: {
      type: Number,
      required: true,
      min: 1,
      unique: true
    },
    platformName: {
      type: String,
      default: ''
    },
    usage: {
      type: String,
      default: ''
    },
    facilities: {
      type: [String],
      default: []
    },
    status: {
      type: String,
      enum: ['Operational', 'Under Maintenance', 'Temporarily Closed', 'Unknown'],
      default: 'Unknown'
    },
    notes: {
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

const Platform = mongoose.model('Platform', platformSchema);

export default Platform;