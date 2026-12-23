const validateProfile = (req, res, next) => {
    const { name, email, professionalTitle, biography } = req.body;

    // Check required fields
    if (!name || !email || !professionalTitle || !biography) {
        return res.status(400).json({
            success: false,
            message: 'All fields are required: name, email, professionalTitle, biography'
        });
    }

    // Check that all fields are strings
    if (
        typeof name !== 'string' ||
        typeof email !== 'string' ||
        typeof professionalTitle !== 'string' ||
        typeof biography !== 'string'
    ) {
        return res.status(400).json({
            success: false,
            message: 'All fields must be strings'
        });
    }

    // Check email format
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        return res.status(400).json({
            success: false,
            message: 'Please provide a valid email address'
        });
    }

    next();
};

module.exports = validateProfile;
