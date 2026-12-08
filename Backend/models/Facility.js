import mongoose from 'mongoose';

const facilitySchema = new mongoose.Schema(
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
    location: {
      type: String,
      default: ''
    },
    availability: {
      type: String,
      enum: ['Available', 'Unavailable', 'Under Maintenance', 'Unknown'],
      default: 'Unknown'
    },
    operatingHours: {
      type: String,
      default: ''
    },
    accessibility: {
      type: Boolean,
      default: false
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

const Facility = mongoose.model('Facility', facilitySchema);

export default Facility;