import Train from '../models/Train.js';

// GET - Retrieve all trains
export const getAllTrains = async (req, res) => {
  const trains = await Train.find().sort({ trainNumber: 1 });

  res.status(200).json({
    success: true,
    count: trains.length,
    data: trains
  });
};

// GET - Retrieve a single train
export const getTrainById = async (req, res) => {
  const train = await Train.findById(req.params.id);

  if (!train) {
    return res.status(404).json({
      success: false,
      message: 'Train not found'
    });
  }

  res.status(200).json({
    success: true,
    data: train
  });
};

// POST - Add a new train
export const addTrain = async (req, res) => {
  try {
    const newTrain = await Train.create(req.body);

    res.status(201).json({
      success: true,
      message: 'Train added successfully',
      data: newTrain
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: 'Train number already exists'
      });
    }

    if (error.name === 'ValidationError') {
      return res.status(400).json({
        success: false,
        message: error.message
      });
    }

    throw error;
  }
};

// PUT - Update an existing train
export const updateTrain = async (req, res) => {
  const train = await Train.findByIdAndUpdate(
    req.params.id,
    req.body,
    {
      new: true,
      runValidators: true
    }
  );

  if (!train) {
    return res.status(404).json({
      success: false,
      message: 'Train not found'
    });
  }

  res.status(200).json({
    success: true,
    message: 'Train updated successfully',
    data: train
  });
};

// DELETE - Remove a train
export const deleteTrain = async (req, res) => {
  const train = await Train.findByIdAndDelete(req.params.id);

  if (!train) {
    return res.status(404).json({
      success: false,
      message: 'Train not found'
    });
  }

  res.status(200).json({
    success: true,
    message: 'Train deleted successfully',
    data: train
  });
};