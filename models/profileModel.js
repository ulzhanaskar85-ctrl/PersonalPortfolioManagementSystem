let profiles = [
    {
        id: 1,
        name: "Ulzhan Askar",
        email: "ulzhan@example.com",
        professionalTitle: "Software Engineering Student",
        biography: "I am a Software Engineering student interested in web development and modern technologies."
    },
    {
        id: 2,
        name: "Alex Johnson",
        email: "alex@example.com",
        professionalTitle: "Web Developer",
        biography: "I am a web developer passionate about creating useful applications."
    }
];

let nextId = 3;

// Get all profiles
const getAllProfiles = () => profiles;

// Get profile by ID
const getProfileById = (id) => {
    return profiles.find(profile => profile.id === Number(id));
};

// Create profile
const createProfile = (profileData) => {
    const newProfile = {
        id: nextId++,
        ...profileData
    };

    profiles.push(newProfile);
    return newProfile;
};

// Update profile
const updateProfile = (id, updatedData) => {
    const index = profiles.findIndex(
        profile => profile.id === Number(id)
    );

    if (index === -1) return null;

    profiles[index] = {
        ...profiles[index],
        ...updatedData,
        id: Number(id)
    };

    return profiles[index];
};

// Delete profile
const deleteProfile = (id) => {
    const index = profiles.findIndex(
        profile => profile.id === Number(id)
    );

    if (index === -1) return null;

    return profiles.splice(index, 1)[0];
};

module.exports = {
    getAllProfiles,
    getProfileById,
    createProfile,
    updateProfile,
    deleteProfile
};
