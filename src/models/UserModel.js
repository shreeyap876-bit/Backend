let users = [
    {
        id: 1,
        firstName: "Sandhya",
        lastName: "Lamichhane",
        email: "sandhya@example.com",
        password: "123456"
    }
];

let nextUserId = 2;

const getAllUsers = () => users;

const getUserById = (id) => {
    return users.find(user => user.id === parseInt(id));
};

const createUser = (newUser) => {
    newUser.id = nextUserId++;
    users.push(newUser);
    return newUser;
};

const updateUser = (id, updatedUser) => {
    const index = users.findIndex(user => user.id === parseInt(id));

    if (index === -1) return null;

    updatedUser.id = parseInt(id);
    users[index] = updatedUser;

    return updatedUser;
};

const deleteUser = (id) => {
    const index = users.findIndex(user => user.id === parseInt(id));

    if (index === -1) return null;

    return users.splice(index, 1)[0];
};

module.exports = {
    getAllUsers,
    getUserById,
    createUser,
    updateUser,
    deleteUser
};