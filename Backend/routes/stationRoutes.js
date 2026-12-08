import express from 'express';

import {
  getStation,
  createStation,
  updateStation
} from '../controllers/stationController.js';

const router = express.Router();

router.get('/', getStation);
router.post('/', createStation);
router.put('/', updateStation);

export default router;