
import express from 'express';

import {
  getEmergencyContacts,
  getEmergencyContactById,
  createEmergencyContact,
  updateEmergencyContact,
  deleteEmergencyContact
} from '../controllers/emergencyContactController.js';

import { protect, adminOnly } from '../middleware/authMiddleware.js';

const router = express.Router();

// Public routes
router.get('/', getEmergencyContacts);
router.get('/:id', getEmergencyContactById);

// Admin-only routes
router.post('/', protect, adminOnly, createEmergencyContact);
router.put('/:id', protect, adminOnly, updateEmergencyContact);
router.delete('/:id', protect, adminOnly, deleteEmergencyContact);

export default router;
