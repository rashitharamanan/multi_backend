const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/authMiddleware");
const { vendorOnly } = require("../middleware/VendorMiddleware");

const productController = require("../controllers/productController");


// ✅ Vendor Add Product
router.post(
  "/",
  protect,
  vendorOnly,
  productController.addProduct
);

// ✅ Vendor Get Products
router.get(
  "/",
  protect,
  vendorOnly,
  productController.getVendorProducts
);

// ✅ Vendor Update Product
router.put(
  "/:id",
  protect,
  vendorOnly,
  productController.updateProduct
);

// ✅ Vendor Delete Product
router.delete(
  "/:id",
  protect,
  vendorOnly,
  productController.deleteProduct
);

module.exports = router;
