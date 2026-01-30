const pool = require("../config/db");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");


// ✅ REGISTER USER (Customer / Vendor / Delivery)
exports.registerUser = async (req, res) => {
  try {
    const role = req.params.role;

    // ❌ Admin cannot register
    if (role === "admin") {
      return res.status(403).json({ message: "Admin cannot register ❌" });
    }

    // ✅ Allowed roles
    const allowedRoles = ["customer", "vendor", "delivery"];
    if (!allowedRoles.includes(role)) {
      return res.status(400).json({ message: "Invalid Role ❌" });
    }

    const { email, password } = req.body;

    // Role-specific fields
    const { full_name, phone, address, restaurant_name, vehicle_type } = req.body;

    // Vendor needs approval
    let approved = true;
    if (role === "vendor") approved = false;

    // Check email exists
    const userExist = await pool.query(
      "SELECT * FROM users WHERE email=$1",
      [email]
    );

    if (userExist.rows.length > 0) {
      return res.status(400).json({ message: "Email already registered ❌" });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // ✅ Insert into USERS table
    const newUser = await pool.query(
      "INSERT INTO users (email, password, role, is_approved) VALUES ($1,$2,$3,$4) RETURNING *",
      [email, hashedPassword, role, approved]
    );

    const user = newUser.rows[0];

    // ✅ Insert into Role Profile Table
    if (role === "customer") {
      await pool.query(
        "INSERT INTO customers (user_id, full_name, phone, address) VALUES ($1,$2,$3,$4)",
        [user.id, full_name, phone, address]
      );
    }

    if (role === "vendor") {
      await pool.query(
        "INSERT INTO restaurants (user_id, restaurant_name, address) VALUES ($1,$2,$3)",
        [user.id, restaurant_name, address]
      );
    }

    if (role === "delivery") {
      await pool.query(
        "INSERT INTO delivery_partners (user_id, full_name, phone, vehicle_type) VALUES ($1,$2,$3,$4)",
        [user.id, full_name, phone, vehicle_type]
      );
    }

    res.status(201).json({
      message: `${role} registered successfully ✅`,
      user: {
        id: user.id,
        email: user.email,
        role: user.role,
        is_approved: user.is_approved,
      },
    });

  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};



// ✅ LOGIN USER
exports.loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find user in USERS table
    const userResult = await pool.query(
      "SELECT * FROM users WHERE email=$1",
      [email]
    );

    if (userResult.rows.length === 0) {
      return res.status(400).json({ message: "User not found ❌" });
    }

    const user = userResult.rows[0];

    // Vendor approval check
    if (user.role === "vendor" && user.is_approved === false) {
      return res.status(403).json({
        message: "Vendor not approved by admin yet ❌",
      });
    }

    // Compare password
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials ❌" });
    }

    // Token
    const token = jwt.sign(
      { id: user.id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({
      message: "Login successful ✅",
      token,
      user: {
        id: user.id,
        role: user.role,
      },
    });

  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};
