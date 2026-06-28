const express = require("express");
const verifyToken = require("../middleware/auth");

const router = express.Router();

// 🔒 Protected — only authenticated users
router.get("/dashboard", verifyToken, (req, res) => {
  res.status(200).json({
    message: `Welcome to the dashboard, ${req.user.name}!`,
    user: req.user
  });
});

// 🔒 Profile route
router.get("/profile", verifyToken, (req, res) => {
  res.status(200).json({
    message: "This is your profile data.",
    user: req.user
  });
});

module.exports = router;
