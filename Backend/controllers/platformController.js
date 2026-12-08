import Platform from '../models/Platform.js';

// Get all platforms
export const getPlatforms = async (req, res, next) => {
  try {
    const platforms = await Platform.find().sort({ platformNumber: 1 });

    res.status(200).json({
      success: true,
      count: platforms.length,
      data: platforms
    });
  } catch (error) {
    next(error);
  }
};

// Get a single platform
export const getPlatformById = async (req, res, next) => {
  try {
    const platform = await Platform.findById(req.params.id);

    if (!platform) {
      return res.status(404).json({
        success: false,
        message: 'Platform not found'
      });
    }

    res.status(200).json({
      success: true,
      data: platform
    });
  } catch (error) {
    next(error);
  }
};

// Create a platform
export const createPlatform = async (req, res, next) => {
  try {
    const platform = await Platform.create(req.body);

    res.status(201).json({
      success: true,
      message: 'Platform created successfully',
      data: platform
    });
  } catch (error) {
    next(error);
  }
};

// Update a platform
export const updatePlatform = async (req, res, next) => {
  try {
    const platform = await Platform.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    if (!platform) {
      return res.status(404).json({
        success: false,
        message: 'Platform not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Platform updated successfully',
      data: platform
    });
  } catch (error) {
    next(error);
  }
};

// Delete a platform
export const deletePlatform = async (req, res, next) => {
  try {
    const platform = await Platform.findByIdAndDelete(req.params.id);

    if (!platform) {
      return res.status(404).json({
        success: false,
        message: 'Platform not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Platform deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};