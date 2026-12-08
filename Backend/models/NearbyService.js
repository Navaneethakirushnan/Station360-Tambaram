import mongoose from 'mongoose';

const nearbyServiceSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    category: {
      type: String,
      required: true,
      trim: true
    },
    description: {
      type: String,
      default: ''
    },
    address: {
      type: String,
      required: true,
      trim: true
    },
    distanceFromStation: {
      type: String,
      default: ''
    },
    contactNumber: {
      type: String,
      default: ''
    },
    operatingHours: {
      type: String,
      default: ''
    },
    locationUrl: {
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

const NearbyService = mongoose.model('NearbyService', nearbyServiceSchema);

export default NearbyService;