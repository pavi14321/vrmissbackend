const pool = require("../config/db");

// GET ALL ORDERS
const getOrders = async (req, res) => {

    try {

        const result = await pool.query(
            "SELECT * FROM orders ORDER BY order_id"
        );

        res.status(200).json(result.rows);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

// GET ORDER BY ID
const getOrderById = async (req, res) => {

    const { id } = req.params;

    try {

        const result = await pool.query(
            "SELECT * FROM orders WHERE order_id=$1",
            [id]
        );

        if (result.rows.length === 0) {

            return res.status(404).json({
                message: "Order Not Found"
            });

        }

        res.json(result.rows[0]);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

// CREATE ORDER
const createOrder = async (req, res) => {

    const {
        uid,
        pid,
        quantity
    } = req.body;

    try {

        const result = await pool.query(
            `INSERT INTO orders
            (uid,pid,quantity)
            VALUES($1,$2,$3)
            RETURNING *`,
            [uid, pid, quantity]
        );

        res.status(201).json(result.rows[0]);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

// UPDATE ORDER
const updateOrder = async (req, res) => {

    const { id } = req.params;

    const {
        uid,
        pid,
        quantity
    } = req.body;

    try {

        const result = await pool.query(
            `UPDATE orders
             SET
                uid=$1,
                pid=$2,
                quantity=$3
             WHERE order_id=$4
             RETURNING *`,
            [uid, pid, quantity, id]
        );

        if (result.rows.length === 0) {

            return res.status(404).json({
                message: "Order Not Found"
            });

        }

        res.json(result.rows[0]);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

// DELETE ORDER
const deleteOrder = async (req, res) => {

    const { id } = req.params;

    try {

        const result = await pool.query(
            "DELETE FROM orders WHERE order_id=$1 RETURNING *",
            [id]
        );

        if (result.rows.length === 0) {

            return res.status(404).json({
                message: "Order Not Found"
            });

        }

        res.json({
            message: "Order Deleted Successfully"
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

// JOIN QUERY
const getOrderDetails = async (req, res) => {

    try {

        const result = await pool.query(
            `
            SELECT

                o.order_id,

                u.uid,
                u.name,
                u.email,

                p.pid,
                p.name AS product_name,
                p.category,
                p.price,

                o.quantity,

                (p.price * o.quantity) AS total_price,

                o.order_date

            FROM orders o

            INNER JOIN users u
            ON o.uid=u.uid

            INNER JOIN products p
            ON o.pid=p.pid

            ORDER BY o.order_id
            `
        );

        res.status(200).json(result.rows);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

module.exports = {

    getOrders,
    getOrderById,
    createOrder,
    updateOrder,
    deleteOrder,
    getOrderDetails

};