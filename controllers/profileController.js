const Profile = require('../models/profileModel');

// GET /api/profiles
const getAllProfiles = (req, res) => {
    const profiles = Profile.getAllProfiles();

    res.status(200).json({
        success: true,
        count: profiles.length,
        data: profiles
    });
};

// GET /api/profiles/:id
const getProfileById = (req, res, next) => {
    const profile = Profile.getProfileById(req.params.id);

    if (!profile) {
        const error = new Error('Profile not found');
        error.status = 404;
        return next(error);
    }

    res.status(200).json({
        success: true,
        data: profile
    });
};

// POST /api/profiles
const createProfile = (req, res) => {
    const newProfile = Profile.createProfile(req.body);

    res.status(201).json({
        success: true,
        message: 'Profile created successfully',
        data: newProfile
    });
};

// PUT /api/profiles/:id
const updateProfile = (req, res, next) => {
    const updatedProfile = Profile.updateProfile(
        req.params.id,
        req.body
    );

    if (!updatedProfile) {
        const error = new Error('Profile not found');
        error.status = 404;
        return next(error);
    }

    res.status(200).json({
        success: true,
        message: 'Profile updated successfully',
        data: updatedProfile
    });
};

// DELETE /api/profiles/:id
const deleteProfile = (req, res, next) => {
    const deletedProfile = Profile.deleteProfile(req.params.id);

    if (!deletedProfile) {
        const error = new Error('Profile not found');
        error.status = 404;
        return next(error);
    }

    res.status(200).json({
        success: true,
        message: 'Profile deleted successfully',
        data: deletedProfile
    });
};

module.exports = {
    getAllProfiles,
    getProfileById,
    createProfile,
    updateProfile,
    deleteProfile
};
