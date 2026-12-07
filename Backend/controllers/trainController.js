import mongoose from 'mongoose';
import Train from '../models/Train.js';

// GET all trains
export const getTrains = async (req, res) => {
  try {
    const trains = await Train.find().sort({ trainNumber: 1 });

    res.status(200).json({
      success: true,
      count: trains.length,
      data: trains
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch trains',
      error: error.message
    });
  }
};

// GET single train
export const getTrainById = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid train ID'
      });
    }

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
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch train',
      error: error.message
    });
  }
};

// CREATE train
export const createTrain = async (req, res) => {
  try {
    const train = await Train.create(req.body);

    res.status(201).json({
      success: true,
      message: 'Train created successfully',
      data: train
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: 'A train with this number already exists'
      });
    }

    if (error.name === 'ValidationError') {
      return res.status(400).json({
        success: false,
        message: 'Invalid train information',
        error: error.message
      });
    }

    res.status(500).json({
      success: false,
      message: 'Failed to create train',
      error: error.message
    });
  }
};

// UPDATE train
export const updateTrain = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid train ID'
      });
    }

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
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: 'A train with this number already exists'
      });
    }

    if (error.name === 'ValidationError') {
      return res.status(400).json({
        success: false,
        message: 'Invalid train information',
        error: error.message
      });
    }

    res.status(500).json({
      success: false,
      message: 'Failed to update train',
      error: error.message
    });
  }
};

// DELETE train
export const deleteTrain = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid train ID'
      });
    }

    const train = await Train.findByIdAndDelete(req.params.id);

    if (!train) {
      return res.status(404).json({
        success: false,
        message: 'Train not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Train deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to delete train',
      error: error.message
    });
  }
};