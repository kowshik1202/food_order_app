const mongoose = require("mongoose");

const orderModel = new mongoose.Schema(
  {
    food: [
      {
        foodId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Food",
          required: [true, "FOOD ID REQUIRED"],
        },
        quantity: {
          type: Number,
          required: [true, "Quantity Required"],
          default: 1,
        },
      },
    ],

    payment: {
      type: String,
      enum: ["COD", "CARD", "UPI"],
      default: "COD",
    },

    amount: {
      type: Number,
      required: [true, "AMOUNT REQUIRED"],
    },

    transactionId: {
      type: String,
      required: [true, "TRANSACTION ID REQUIRED"],
    },

    buyer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "BUYER REQUIRED"],
    },

    status: {
      type: String,
      enum: ["PENDING", "CONFIRMED", "PREPARING", "DELIVERED", "CANCELLED"],
      default: "PENDING",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Order", orderModel);
