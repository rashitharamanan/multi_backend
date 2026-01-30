const express = require("express");
const cors = require("cors");
require("dotenv").config();

const authRoutes = require("./routes/authRoutes");
const adminRoutes = require("./routes/adminRoutes");
const productRoutes = require("./routes/productRoutes");
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

app.use("/api/admin", adminRoutes);
app.use("/api/vendor/products", productRoutes);
// Test Route
app.get("/", (req, res) => {
  res.send("Quick Delivery Backend Running 🚀");
});

// Auth Routes
app.use("/api/auth", authRoutes);

// Server Start
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
