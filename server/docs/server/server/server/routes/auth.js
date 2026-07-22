const express = require("express");

const router = express.Router();

// Login
router.post("/login", (req, res) => {
  res.json({
    success: true,
    message: "Login endpoint created."
  });
});

// Register
router.post("/register", (req, res) => {
  res.json({
    success: true,
    message: "Register endpoint created."
  });
});

module.exports = router;
