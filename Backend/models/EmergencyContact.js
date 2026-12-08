import mongoose from 'mongoose';

const emergencyContactSchema = new mongoose.Schema(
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
    phoneNumber: {
      type: String,
      required: true,
      trim: true
    },
    description: {
      type: String,
      default: ''
    },
    availability: {
      type: String,
      enum: ['24/7', 'Working Hours', 'Limited Hours', 'Unknown'],
      default: 'Unknown'
    },
    location: {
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

const EmergencyContact = mongoose.model(
  'EmergencyContact',
  emergencyContactSchema
);

export default EmergencyContact;