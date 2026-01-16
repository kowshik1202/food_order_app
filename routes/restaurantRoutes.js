const express = require("express");
const router = express.Router();

// Controllers
const {
  createRestaurant,
  getAllRestaurants,
  getRestaurant,      // ✅ correct name
  updateRestaurant,
  deleteRestaurant
} = require("../controllers/restaurantController");

// Middlewares
const { authMiddleware } = require("../middlewares/authMiddleware");
const { adminMiddleware } = require("../middlewares/adminMiddleware");

// Routes

router.post("/create", authMiddleware, adminMiddleware, createRestaurant);
router.get("/all", getAllRestaurants);
router.get("/:id", getRestaurant);          // ✅ fixed
router.put("/update/:id", authMiddleware, adminMiddleware, updateRestaurant);
router.delete("/delete/:id", authMiddleware, adminMiddleware, deleteRestaurant);

module.exports = router;
