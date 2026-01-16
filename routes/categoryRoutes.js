const express = require("express");
const router = express.Router();

const {
  createCategory,
  updateCategory,
  deleteCategory,
  getAllCategories
} = require("../controllers/categoryController");

router.post("/create-category", createCategory);

// ✅ ID MUST BE IN URL
router.put("/update-category/:id", updateCategory);
router.delete("/delete-category/:id", deleteCategory);

// ✅ GET should be GET, not POST
router.get("/getAllCategories", getAllCategories);

module.exports = router;
