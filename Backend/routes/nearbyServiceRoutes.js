import express from 'express';

import {
  getNearbyServices,
  getNearbyServiceById,
  createNearbyService,
  updateNearbyService,
  deleteNearbyService
} from '../controllers/nearbyServiceController.js';

const router = express.Router();

router.get('/', getNearbyServices);
router.get('/:id', getNearbyServiceById);
router.post('/', createNearbyService);
router.put('/:id', updateNearbyService);
router.delete('/:id', deleteNearbyService);

export default router;