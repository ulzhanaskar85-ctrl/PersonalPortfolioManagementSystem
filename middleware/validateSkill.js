const validateSkill = (req, res, next) => {
    const { name, category, level } = req.body;

    if (!name || !category || !level) {
        return res.status(400).json({
            success: false,
            message: 'All fields are required: name, category, level'
        });
    }

    if (
        typeof name !== 'string' ||
        typeof category !== 'string' ||
        typeof level !== 'string'
    ) {
        return res.status(400).json({
            success: false,
            message: 'All fields must be strings'
        });
    }

    next();
};

module.exports = validateSkill;