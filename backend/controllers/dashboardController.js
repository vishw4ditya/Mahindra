const Product = require("../models/Product");
const Enquiry = require("../models/Enquiry");
const Review = require("../models/Review");
const ContactUs = require("../models/ContactUs");
const Branch = require("../models/Branch");

// GET /api/dashboard/stats  (admin)
exports.getStats = async (req, res) => {
  try {
    const [products, enquiries, reviews, pendingReviews, messages, branches] = await Promise.all([
      Product.countDocuments(),
      Enquiry.countDocuments(),
      Review.countDocuments(),
      Review.countDocuments({ status: "No" }),
      ContactUs.countDocuments(),
      Branch.countDocuments(),
    ]);
    res.json({ products, enquiries, reviews, pendingReviews, messages, branches });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};
