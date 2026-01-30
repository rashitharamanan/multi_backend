const express = require("express");
const router = express.Router();

const {
  registerUser,
  loginUser,
} = require("../controllers/authController");


// ✅ Register (Customer/Vendor/Delivery)
router.post("/register/:role", registerUser);

// ✅ Login (All roles including Admin)
router.post("/login", loginUser);

module.exports = router;
