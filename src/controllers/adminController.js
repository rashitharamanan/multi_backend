const pool = require("../config/db");




// ✅ Get All Pending Vendors
exports.getPendingVendors = async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT id, name, email, role, is_approved FROM users WHERE role='vendor' AND is_approved=false"
    );

    res.json({
      message: "Pending vendors list ✅",
      vendors: result.rows,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};


// ✅ Approve Vendor
exports.approveVendor = async (req, res) => {
  try {
    const vendorId = req.params.id;

    await pool.query(
      "UPDATE users SET is_approved=true WHERE id=$1 AND role='vendor'",
      [vendorId]
    );

    res.json({
      message: "Vendor approved successfully ✅",
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};


