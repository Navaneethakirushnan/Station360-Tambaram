import EmergencyContact from '../models/EmergencyContact.js';

// Get all emergency contacts
export const getEmergencyContacts = async (req, res, next) => {
  try {
    const contacts = await EmergencyContact.find().sort({ category: 1 });

    res.status(200).json({
      success: true,
      count: contacts.length,
      data: contacts
    });
  } catch (error) {
    next(error);
  }
};

// Get a single emergency contact
export const getEmergencyContactById = async (req, res, next) => {
  try {
    const contact = await EmergencyContact.findById(req.params.id);

    if (!contact) {
      return res.status(404).json({
        success: false,
        message: 'Emergency contact not found'
      });
    }

    res.status(200).json({
      success: true,
      data: contact
    });
  } catch (error) {
    next(error);
  }
};

// Create an emergency contact
export const createEmergencyContact = async (req, res, next) => {
  try {
    const contact = await EmergencyContact.create(req.body);

    res.status(201).json({
      success: true,
      message: 'Emergency contact created successfully',
      data: contact
    });
  } catch (error) {
    next(error);
  }
};

// Update an emergency contact
export const updateEmergencyContact = async (req, res, next) => {
  try {
    const contact = await EmergencyContact.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    if (!contact) {
      return res.status(404).json({
        success: false,
        message: 'Emergency contact not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Emergency contact updated successfully',
      data: contact
    });
  } catch (error) {
    next(error);
  }
};

// Delete an emergency contact
export const deleteEmergencyContact = async (req, res, next) => {
  try {
    const contact = await EmergencyContact.findByIdAndDelete(req.params.id);

    if (!contact) {
      return res.status(404).json({
        success: false,
        message: 'Emergency contact not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Emergency contact deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};