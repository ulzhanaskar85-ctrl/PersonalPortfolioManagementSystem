const Skill = require('../models/skillModel');

// GET all skills
const getAllSkills = (req, res) => {
    const skills = Skill.getAllSkills();

    res.status(200).json({
        success: true,
        count: skills.length,
        data: skills
    });
};

// GET skill by ID
const getSkillById = (req, res, next) => {
    const skill = Skill.getSkillById(req.params.id);

    if (!skill) {
        const error = new Error('Skill not found');
        error.status = 404;
        return next(error);
    }

    res.status(200).json({
        success: true,
        data: skill
    });
};

// CREATE skill
const createSkill = (req, res) => {
    const newSkill = Skill.createSkill(req.body);

    res.status(201).json({
        success: true,
        message: 'Skill created successfully',
        data: newSkill
    });
};

// UPDATE skill
const updateSkill = (req, res, next) => {
    const updatedSkill = Skill.updateSkill(
        req.params.id,
        req.body
    );

    if (!updatedSkill) {
        const error = new Error('Skill not found');
        error.status = 404;
        return next(error);
    }

    res.status(200).json({
        success: true,
        message: 'Skill updated successfully',
        data: updatedSkill
    });
};

// DELETE skill
const deleteSkill = (req, res, next) => {
    const deletedSkill = Skill.deleteSkill(req.params.id);

    if (!deletedSkill) {
        const error = new Error('Skill not found');
        error.status = 404;
        return next(error);
    }

    res.status(200).json({
        success: true,
        message: 'Skill deleted successfully',
        data: deletedSkill
    });
};

module.exports = {
    getAllSkills,
    getSkillById,
    createSkill,
    updateSkill,
    deleteSkill
};