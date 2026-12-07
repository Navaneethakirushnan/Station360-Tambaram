
import express from 'express';

import {
  getAllTrains,
  getTrainById,
  addTrain,
  updateTrain,
  deleteTrain
} from '../controllers/trainController.js';

const router = express.Router();

router.get('/', getAllTrains);
router.get('/:id', getTrainById);
router.post('/', addTrain);
router.put('/:id', updateTrain);
router.delete('/:id', deleteTrain);

export default router;
