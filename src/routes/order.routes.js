const express = require("express");

const router = express.Router();

const {
    getOrders,
    getOrderById,
    createOrder,
    updateOrder,
    deleteOrder,
    getOrderDetails
} = require("../controllers/order.controller");

router.get("/", getOrders);

router.get("/details", getOrderDetails);

router.get("/:id", getOrderById);

router.post("/", createOrder);

router.put("/:id", updateOrder);

router.delete("/:id", deleteOrder);

module.exports = router;    