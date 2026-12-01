const mongoose = require("mongoose");

const branchSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    address: { type: String, default: "" },
    phone: { type: String, default: "" },
    email: { type: String, default: "" },
    // Optional full Google Maps *embed* URL (Share > Embed a map > copy the src="..." value).
    // If left blank, the frontend falls back to a keyless query-based embed using name + address.
    mapEmbedUrl: { type: String, default: "" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Branch", branchSchema);
