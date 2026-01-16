const orderModel = require("../models/orderModel");
const mongoose = require("mongoose");

/* ================= CREATE ORDER ================= */
const createOrder = async (req, res) => {
  try {
    const { food, payment, amount, transactionId, status, buyer } = req.body;

    if (!food || food.length === 0 || !amount || !transactionId) {
      return res.status(400).send({
        status: false,
        message: "Invalid Data",
      });
    }

    // If buyer comes from body
    const buyerId = buyer || req.user?.id;

    if (!buyerId || !mongoose.Types.ObjectId.isValid(buyerId)) {
      return res.status(400).send({
        status: false,
        message: "Invalid Buyer ID",
      });
    }

    const order = await orderModel.create({
      food,
      payment,
      amount,
      transactionId,
      buyer: buyerId, // ✅ FIXED
      status,
    });

    res.status(201).send({
      status: true,
      message: "Order Created",
      order,
    });
  } catch (error) {
    console.error("error", error.message);
    res.status(500).send({
      status: false,
      message: error.message,
    });
  }
};

/* ================= CHANGE ORDER STATUS ================= */
const changeStatus = async (req, res) => {
  try {
    const { id, status } = req.body;

    if (!id || !status) {
      return res.status(400).send({
        status: false,
        message: "Invalid Data",
      });
    }

    const existingOrder = await orderModel.findById(id);
    if (!existingOrder) {
      return res.status(404).send({
        status: false,
        message: "ORDER NOT FOUND",
      });
    }

    existingOrder.status = status;
    const updateOrder = await existingOrder.save();

    res.status(200).send({
      status: true,
      message: "Status updated",
      order: updateOrder, // ✅ FIXED
    });
  } catch (error) {
    console.error("error", error.message);
    res.status(500).send({
      status: false,
      message: error.message,
    });
  }
};

/* ================= GET ALL ORDERS ================= */
const getAllOrders = async (req, res) => {
  try {
    const orders = await orderModel.find().populate("food.foodId");

    if (orders.length === 0) {
      return res.status(200).send({
        status: false,
        message: "No Orders Found",
      });
    }

    res.status(200).send({
      status: true,
      message: "All Orders",
      orders,
    });
  } catch (error) {
    console.error("error", error.message);
    res.status(500).send({
      status: false,
      message: "INTERNAL SERVER ERROR",
    });
  }
};

module.exports = { createOrder, changeStatus, getAllOrders };
