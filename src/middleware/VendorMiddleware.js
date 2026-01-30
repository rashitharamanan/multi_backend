exports.vendorOnly = (req, res, next) => {
  if (req.user.role !== "vendor") {
    return res.status(403).json({
      message: "Access Denied ❌ Vendor Only",
    });
  }
  next();
};
