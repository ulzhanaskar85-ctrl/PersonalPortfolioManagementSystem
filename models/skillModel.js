let skills = [
    {
        id: 1,
        name: "JavaScript",
        category: "Programming",
        level: "Intermediate"
    },
    {
        id: 2,
        name: "HTML",
        category: "Web Development",
        level: "Advanced"
    },
    {
        id: 3,
        name: "Python",
        category: "Programming",
        level: "Beginner"
    }
];

let nextId = 4;

// Get all skills
const getAllSkills = () => skills;

// Get skill by ID
const getSkillById = (id) => {
    return skills.find(skill => skill.id === Number(id));
};

// Create skill
const createSkill = (skillData) => {
    const newSkill = {
        id: nextId++,
        ...skillData
    };

    skills.push(newSkill);
    return newSkill;
};

// Update skill
const updateSkill = (id, updatedData) => {
    const index = skills.findIndex(
        skill => skill.id === Number(id)
    );

    if (index === -1) return null;

    skills[index] = {
        ...skills[index],
        ...updatedData,
        id: Number(id)
    };

    return skills[index];
};

// Delete skill
const deleteSkill = (id) => {
    const index = skills.findIndex(
        skill => skill.id === Number(id)
    );

    if (index === -1) return null;

    return skills.splice(index, 1)[0];
};

module.exports = {
    getAllSkills,
    getSkillById,
    createSkill,
    updateSkill,
    deleteSkill
};