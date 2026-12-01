const mongoose = require("mongoose");

const enquirySchema = new mongoose.Schema(
  {
    product: { type: mongoose.Schema.Types.ObjectId, ref: "Product", required: true },
    productCode: { type: String, required: true },
    productName: { type: String, default: "" },
    name: { type: String, required: true, trim: true },
    mobileNo: { type: String, required: true, trim: true },
    address: { type: String, default: "" },
    message: { type: String, required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Enquiry", enquirySchema);
