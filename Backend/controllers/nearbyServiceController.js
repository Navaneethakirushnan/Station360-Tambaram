import NearbyService from '../models/NearbyService.js';

// Get all nearby services
export const getNearbyServices = async (req, res, next) => {
  try {
    const services = await NearbyService.find().sort({ category: 1, name: 1 });

    res.status(200).json({
      success: true,
      count: services.length,
      data: services
    });
  } catch (error) {
    next(error);
  }
};

// Get a single nearby service
export const getNearbyServiceById = async (req, res, next) => {
  try {
    const service = await NearbyService.findById(req.params.id);

    if (!service) {
      return res.status(404).json({
        success: false,
        message: 'Nearby service not found'
      });
    }

    res.status(200).json({
      success: true,
      data: service
    });
  } catch (error) {
    next(error);
  }
};

// Create a nearby service
export const createNearbyService = async (req, res, next) => {
  try {
    const service = await NearbyService.create(req.body);

    res.status(201).json({
      success: true,
      message: 'Nearby service created successfully',
      data: service
    });
  } catch (error) {
    next(error);
  }
};

// Update a nearby service
export const updateNearbyService = async (req, res, next) => {
  try {
    const service = await NearbyService.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    if (!service) {
      return res.status(404).json({
        success: false,
        message: 'Nearby service not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Nearby service updated successfully',
      data: service
    });
  } catch (error) {
    next(error);
  }
};

// Delete a nearby service
export const deleteNearbyService = async (req, res, next) => {
  try {
    const service = await NearbyService.findByIdAndDelete(req.params.id);

    if (!service) {
      return res.status(404).json({
        success: false,
        message: 'Nearby service not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Nearby service deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};