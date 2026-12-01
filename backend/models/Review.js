const mongoose = require("mongoose");

const reviewSchema = new mongoose.Schema(
  {
    product: { type: mongoose.Schema.Types.ObjectId, ref: "Product", required: true },
    productCode: { type: String, required: true },
    name: { type: String, required: true, trim: true },
    email: { type: String, default: "" },
    comment: { type: String, required: true },
    status: { type: String, enum: ["Yes", "No"], default: "No" }, // Yes = approved/visible
  },
  { timestamps: true }
);

module.exports = mongoose.model("Review", reviewSchema);
