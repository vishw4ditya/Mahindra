const Enquiry = require("../models/Enquiry");
const Product = require("../models/Product");

// POST /api/enquiries  (public)
exports.createEnquiry = async (req, res) => {
  try {
    const { productId, name, mobileNo, address, message } = req.body;
    const product = await Product.findById(productId);
    if (!product) return res.status(404).json({ message: "Product not found" });

    const enquiry = await Enquiry.create({
      product: product._id,
      productCode: product.productCode,
      productName: product.productName,
      name,
      mobileNo,
      address,
      message,
    });
    res.status(201).json(enquiry);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// GET /api/enquiries  (admin)
exports.getEnquiries = async (req, res) => {
  try {
    const enquiries = await Enquiry.find().sort({ createdAt: -1 });
    res.json(enquiries);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};
