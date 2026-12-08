import express from 'express';

import {
  getEmergencyContacts,
  getEmergencyContactById,
  createEmergencyContact,
  updateEmergencyContact,
  deleteEmergencyContact
} from '../controllers/emergencyContactController.js';

const router = express.Router();

router.get('/', getEmergencyContacts);
router.get('/:id', getEmergencyContactById);
router.post('/', createEmergencyContact);
router.put('/:id', updateEmergencyContact);
router.delete('/:id', deleteEmergencyContact);

export default router;