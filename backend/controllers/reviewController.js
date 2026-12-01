const Review = require("../models/Review");
const Product = require("../models/Product");

// POST /api/reviews  (public, defaults to pending/hidden)
exports.createReview = async (req, res) => {
  try {
    const { productId, name, email, comment } = req.body;
    const product = await Product.findById(productId);
    if (!product) return res.status(404).json({ message: "Product not found" });

    const review = await Review.create({
      product: product._id,
      productCode: product.productCode,
      name,
      email,
      comment,
      status: "No",
    });
    res.status(201).json(review);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// GET /api/reviews/product/:productId  (public, approved only)
exports.getApprovedReviewsForProduct = async (req, res) => {
  try {
    const reviews = await Review.find({ product: req.params.productId, status: "Yes" }).sort({
      createdAt: -1,
    });
    res.json(reviews);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// GET /api/reviews  (admin, all)
exports.getAllReviews = async (req, res) => {
  try {
    const reviews = await Review.find().sort({ createdAt: -1 });
    res.json(reviews);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// PATCH /api/reviews/:id/status  (admin, toggle Yes/No)
exports.toggleReviewStatus = async (req, res) => {
  try {
    const review = await Review.findById(req.params.id);
    if (!review) return res.status(404).json({ message: "Review not found" });
    review.status = review.status === "Yes" ? "No" : "Yes";
    await review.save();
    res.json(review);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};
