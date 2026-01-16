const userModel = require("../models/userModel");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// ===================== REGISTER =====================
const register = async (req, res) => {
  try {
    const { userName, email, password, address, phone, answer, userType } = req.body;

    // ✅ All fields required
    if (!userName || !email || !password || !address || !phone || !answer) {
      return res.status(400).send({ status: false, message: "All fields are required" });
    }

    // Check if user exists
    const existingUser = await userModel.findOne({ email });
    if (existingUser) {
      return res.status(400).send({ status: false, message: "Account already exists" });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Save user with role (default = user)
    const newUser = await userModel.create({
      userName,
      email,
      password: hashedPassword,
      address,
      phone,
      answer,
      userType: userType?.trim() === "admin" ? "admin" : "user"
    });

    // Remove password before sending
    newUser.password = undefined;

    res.status(201).send({
      status: true,
      message: "User registered successfully",
      user: newUser
    });

  } catch (error) {
    console.error("Register Error:", error);
    res.status(500).send({ status: false, message: "Internal Server Error" });
  }
};

// ===================== LOGIN =====================
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Check email and password
    if (!email || !password) {
      return res.status(400).send({ status: false, message: "Email and password are required" });
    }

    // Find user
    const existingUser = await userModel.findOne({ email });
    if (!existingUser) {
      return res.status(404).send({ status: false, message: "Account does not exist" });
    }

    // Compare password
    const isMatch = await bcrypt.compare(password, existingUser.password);
    if (!isMatch) {
      return res.status(401).send({ status: false, message: "Invalid credentials" });
    }

    // Remove password before sending
    existingUser.password = undefined;

    // Sign JWT including role
    const token = jwt.sign(
      { id: existingUser._id, role: (existingUser.userType || "user").trim() },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.status(200).send({
      status: true,
      token,
      message: "Login successful",
      user: existingUser
    });

  } catch (error) {
    console.error("Login Error:", error);
    res.status(500).send({ status: false, message: "Internal Server Error" });
  }
};

// ===================== UPDATE PASSWORD =====================
const updatePassword = async (req, res) => {
  try {
    const { newPassword, email, answer } = req.body;

    if (!newPassword || !email || !answer) {
      return res.status(400).send({ status: false, message: "Invalid data" });
    }

    const existingUser = await userModel.findOne({ email });
    if (!existingUser) {
      return res.status(400).send({ status: false, message: "Account does not exist" });
    }

    if (existingUser.answer !== answer) {
      return res.status(400).send({ status: false, message: "Invalid answer" });
    }

    const salt = await bcrypt.genSalt(10);
    existingUser.password = await bcrypt.hash(newPassword, salt);
    await existingUser.save();

    res.status(200).send({ status: true, message: "Password updated successfully" });

  } catch (error) {
    console.error("Update Password Error:", error);
    res.status(500).send({ status: false, message: "Internal Server Error" });
  }
};

// ===================== DELETE USER =====================
const deleteUser = async (req, res) => {
  try {
    const id = req.query.id;

    // Validate user
    if (id !== req.user.id) {
      return res.status(400).send({ status: false, message: "Invalid Data" });
    }

    const user = await userModel.findById(id);
    if (!user) {
      return res.status(404).send({ status: false, message: "User not found" });
    }

    await userModel.findByIdAndDelete(id);
    res.status(200).send({ status: true, message: "Account deleted successfully" });

  } catch (error) {
    console.error("Delete User Error:", error);
    res.status(500).send({ status: false, message: "Internal Server Error" });
  }
};

// ===================== EXPORT =====================
module.exports = {
  register,
  login,
  updatePassword,
  deleteUser
};
