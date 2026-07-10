const pool = require("../config/db");

// Get All Users
const getUsers = async (req, res) => {

    try {

        const result = await pool.query(
            "SELECT * FROM users ORDER BY uid"
        );

        res.status(200).json(result.rows);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

// Get User By ID
const getUserById = async (req, res) => {

    const { id } = req.params;

    try {

        const result = await pool.query(
            "SELECT * FROM users WHERE uid=$1",
            [id]
        );

        if (result.rows.length === 0) {

            return res.status(404).json({
                message: "User Not Found"
            });

        }

        res.json(result.rows[0]);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

// Create User
const createUser = async (req, res) => {

    const {
        name,
        email,
        phone,
        address
    } = req.body;

    try {

        const result = await pool.query(
            `INSERT INTO users
            (name,email,phone,address)
            VALUES($1,$2,$3,$4)
            RETURNING *`,
            [
                name,
                email,
                phone,
                address
            ]
        );

        res.status(201).json(result.rows[0]);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

// Update User
const updateUser = async (req, res) => {

    const { id } = req.params;

    const {
        name,
        email,
        phone,
        address
    } = req.body;

    try {

        const result = await pool.query(
            `UPDATE users
            SET
            name=$1,
            email=$2,
            phone=$3,
            address=$4
            WHERE uid=$5
            RETURNING *`,
            [
                name,
                email,
                phone,
                address,
                id
            ]
        );

        res.json(result.rows[0]);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

// Delete User
const deleteUser = async (req, res) => {

    const { id } = req.params;

    try {

        await pool.query(
            "DELETE FROM users WHERE uid=$1",
            [id]
        );

        res.json({
            message: "User Deleted Successfully"
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

module.exports = {
    getUsers,
    getUserById,
    createUser,
    updateUser,
    deleteUser
};