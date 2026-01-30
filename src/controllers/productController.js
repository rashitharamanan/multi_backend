const pool = require("../config/db");


// ✅ Add Product (Vendor Only)
exports.addProduct = async (req, res) => {
  try {
    const vendorId = req.user.id;

    const {
      name,
      description,
      price,
      discount_price,
      category,
      stock,
      image_url,
    } = req.body;

    const newProduct = await pool.query(
      `INSERT INTO products 
      (vendor_id, name, description, price, discount_price, category, stock, image_url)
      VALUES ($1,$2,$3,$4,$5,$6,$7,$8)
      RETURNING *`,
      [
        vendorId,
        name,
        description,
        price,
        discount_price,
        category,
        stock,
        image_url,
      ]
    );

    res.status(201).json({
      message: "Product Added Successfully ✅",
      product: newProduct.rows[0],
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};


// ✅ Get Vendor Products
exports.getVendorProducts = async (req, res) => {
  try {
    const vendorId = req.user.id;

    const products = await pool.query(
      "SELECT * FROM products WHERE vendor_id=$1",
      [vendorId]
    );

    res.json({
      message: "Vendor Products ✅",
      products: products.rows,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};


// ✅ Update Product
exports.updateProduct = async (req, res) => {
  try {
    const vendorId = req.user.id;
    const productId = req.params.id;

    const {
      name,
      description,
      price,
      discount_price,
      category,
      stock,
      image_url,
      is_available,
    } = req.body;

    const updated = await pool.query(
      `UPDATE products 
       SET name=$1, description=$2, price=$3, discount_price=$4,
           category=$5, stock=$6, image_url=$7, is_available=$8
       WHERE id=$9 AND vendor_id=$10
       RETURNING *`,
      [
        name,
        description,
        price,
        discount_price,
        category,
        stock,
        image_url,
        is_available,
        productId,
        vendorId,
      ]
    );

    if (updated.rows.length === 0) {
      return res.status(404).json({
        message: "Product not found ❌",
      });
    }

    res.json({
      message: "Product Updated ✅",
      product: updated.rows[0],
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};


// ✅ Delete Product
exports.deleteProduct = async (req, res) => {
  try {
    const vendorId = req.user.id;
    const productId = req.params.id;

    const deleted = await pool.query(
      "DELETE FROM products WHERE id=$1 AND vendor_id=$2 RETURNING *",
      [productId, vendorId]
    );

    if (deleted.rows.length === 0) {
      return res.status(404).json({
        message: "Product not found ❌",
      });
    }

    res.json({
      message: "Product Deleted ✅",
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};
