const express = require("express");
const router = express.Router();
const requireAdmin = require("../middleware/auth");
const ctrl = require("../controllers/reviewController");

router.post("/", ctrl.createReview); // public
router.get("/product/:productId", ctrl.getApprovedReviewsForProduct); // public
router.get("/", requireAdmin, ctrl.getAllReviews);
router.patch("/:id/status", requireAdmin, ctrl.toggleReviewStatus);

module.exports = router;
