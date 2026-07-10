const pool = require("../config/db");

// GET ALL PRODUCTS
const getProducts = async (req, res) => {

    try {

        const result = await pool.query(
            "SELECT * FROM products ORDER BY pid"
        );

        res.status(200).json(result.rows);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

// GET PRODUCT BY ID
const getProductById = async (req, res) => {

    const { id } = req.params;

    try {

        const result = await pool.query(
            "SELECT * FROM products WHERE pid=$1",
            [id]
        );

        if (result.rows.length === 0) {

            return res.status(404).json({
                message: "Product Not Found"
            });

        }

        res.status(200).json(result.rows[0]);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

// CREATE PRODUCT
const createProduct = async (req, res) => {

    const {
        name,
        category,
        price
    } = req.body;

    try {

        const result = await pool.query(
            `INSERT INTO products
            (name,category,price)
            VALUES($1,$2,$3)
            RETURNING *`,
            [name, category, price]
        );

        res.status(201).json(result.rows[0]);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

// UPDATE PRODUCT
const updateProduct = async (req, res) => {

    const { id } = req.params;

    const {
        name,
        category,
        price
    } = req.body;

    try {

        const result = await pool.query(
            `UPDATE products
            SET
            name=$1,
            category=$2,
            price=$3
            WHERE pid=$4
            RETURNING *`,
            [name, category, price, id]
        );

        if (result.rows.length === 0) {

            return res.status(404).json({
                message: "Product Not Found"
            });

        }

        res.status(200).json(result.rows[0]);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

// DELETE PRODUCT
const deleteProduct = async (req, res) => {

    const { id } = req.params;

    try {

        const result = await pool.query(
            "DELETE FROM products WHERE pid=$1 RETURNING *",
            [id]
        );

        if (result.rows.length === 0) {

            return res.status(404).json({
                message: "Product Not Found"
            });

        }

        res.status(200).json({
            message: "Product Deleted Successfully"
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

module.exports = {
    getProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct
};