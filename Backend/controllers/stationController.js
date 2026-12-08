import Station from '../models/Station.js';

// Get station information
export const getStation = async (req, res, next) => {
  try {
    const station = await Station.findOne();

    if (!station) {
      return res.status(404).json({
        success: false,
        message: 'Station information not found'
      });
    }

    res.status(200).json({
      success: true,
      data: station
    });
  } catch (error) {
    next(error);
  }
};

// Create station information
export const createStation = async (req, res, next) => {
  try {
    const existingStation = await Station.findOne();

    if (existingStation) {
      return res.status(409).json({
        success: false,
        message: 'Station information already exists'
      });
    }

    const station = await Station.create(req.body);

    res.status(201).json({
      success: true,
      message: 'Station information created successfully',
      data: station
    });
  } catch (error) {
    next(error);
  }
};

// Update station information
export const updateStation = async (req, res, next) => {
  try {
    const station = await Station.findOneAndUpdate(
      {},
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    if (!station) {
      return res.status(404).json({
        success: false,
        message: 'Station information not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Station information updated successfully',
      data: station
    });
  } catch (error) {
    next(error);
  }
};
