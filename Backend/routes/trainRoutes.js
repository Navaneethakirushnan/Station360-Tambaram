import express from 'express';

import {
  getTrains,
  getTrainById,
  createTrain,
  updateTrain,
  deleteTrain
} from '../controllers/trainController.js';

const router = express.Router();

router.get('/', getTrains);
router.get('/:id', getTrainById);
router.post('/', createTrain);
router.put('/:id', updateTrain);
router.delete('/:id', deleteTrain);

export default router;