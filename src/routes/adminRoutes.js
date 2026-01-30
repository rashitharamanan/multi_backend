const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/authMiddleware");
const { adminOnly } = require("../middleware/adminMiddleware");

const adminController = require("../controllers/adminController");

// ✅ Approve Vendor Route
router.put(
  "/approve-vendor/:id",
  protect,
  adminOnly,
  adminController.approveVendor
);


router.get(
  "/pending-vendors",
  protect,
  adminOnly,
  adminController.getPendingVendors
);


// ✅ Admin: Approve Vendor
router.put(
  "/approve-vendor/:id",
  protect,
  adminOnly,
  adminController.approveVendor
);
module.exports = router;
