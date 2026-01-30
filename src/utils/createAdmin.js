const bcrypt = require("bcrypt");
const pool = require("../config/db");
require("dotenv").config();

async function createAdmin() {
  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;

  // Check if admin already exists
  const existing = await pool.query(
    "SELECT * FROM users WHERE email=$1",
    [email]
  );

  if (existing.rows.length > 0) {
    console.log("⚠ Admin already exists");
    return;
  }

  // Hash password
  const hashedPassword = await bcrypt.hash(password, 10);

  // Insert admin
  await pool.query(
    "INSERT INTO users (name, email, password, role) VALUES ($1,$2,$3,$4)",
    ["Admin", email, hashedPassword, "admin"]
  );

  console.log("✅ Admin Created Successfully");
}

createAdmin();
