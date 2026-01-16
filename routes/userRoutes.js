const express = require("express");
const router = express.Router();

const {
  register,
  login,
  updatePassword,
  deleteUser
} = require("../controllers/userController");

const { authMiddleware } = require("../middlewares/authMiddleware");

router.post("/register", register);
router.post("/login", login);
router.post("/update-password", updatePassword);
router.post("/delete-user", authMiddleware, deleteUser);

module.exports = router;
