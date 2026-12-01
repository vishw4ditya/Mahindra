const mongoose = require("mongoose");

const PRODUCT_TYPES = [
  "Domestic Filter",
  "Domestic Parts",
  "Industrial Plant",
  "Industrial Parts",
  "Home Appliances",
  "Commercial Parts",
  "Commercial RO",
];

const productSchema = new mongoose.Schema(
  {
    productCode: { type: String, required: true, unique: true, trim: true },
    type: { type: String, required: true, enum: PRODUCT_TYPES },
    productName: { type: String, required: true, trim: true },
    model: { type: String, default: "" },
    purificationBy: { type: String, default: "" },
    activatedMineralCartridgeMode: { type: String, default: "" },
    storageVol: { type: String, default: "" },
    dimensions: { type: String, default: "" },
    onlineTdsMeter: { type: String, default: "" },
    multiStage: { type: String, default: "" },
    details: { type: String, default: "" },
    mainImage: { type: String, default: "" }, // filename in /uploads/products
    images: [{ type: String }], // extra gallery filenames (replaces product_image table)
    price: { type: Number, default: 0 },
    status: { type: String, enum: ["Yes", "No"], default: "Yes" }, // Yes = active/visible
  },
  { timestamps: true }
);

productSchema.index({ type: 1 });

module.exports = mongoose.model("Product", productSchema);
module.exports.PRODUCT_TYPES = PRODUCT_TYPES;
