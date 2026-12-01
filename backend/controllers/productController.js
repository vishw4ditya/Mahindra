const Product = require("../models/Product");
const fs = require("fs");
const path = require("path");

// GET /api/products?type=Domestic+Filter&all=true
exports.getProducts = async (req, res) => {
  try {
    const { type, all } = req.query;
    const filter = {};
    if (type) filter.type = type;
    if (!all || all !== "true") filter.status = "Yes"; // public callers only see active products

    const products = await Product.find(filter).sort({ createdAt: -1 });
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// GET /api/products/:id
exports.getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// GET /api/products/code/:productCode
exports.getProductByCode = async (req, res) => {
  try {
    const product = await Product.findOne({ productCode: req.params.productCode });
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

function genProductCode() {
  return String(Math.floor(10000 + Math.random() * 89999));
}

// POST /api/products  (admin, multipart with mainImage)
exports.createProduct = async (req, res) => {
  try {
    const body = req.body;
    const product = new Product({
      productCode: body.productCode || genProductCode(),
      type: body.type,
      productName: body.productName,
      model: body.model || "",
      purificationBy: body.purificationBy || "",
      activatedMineralCartridgeMode: body.activatedMineralCartridgeMode || "",
      storageVol: body.storageVol || "",
      dimensions: body.dimensions || "",
      onlineTdsMeter: body.onlineTdsMeter || "",
      multiStage: body.multiStage || "",
      details: body.details || "",
      price: body.price || 0,
      status: body.status || "Yes",
      mainImage: req.file ? req.file.filename : "",
    });
    await product.save();
    res.status(201).json(product);
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({ message: "Product code already exists" });
    }
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// PUT /api/products/:id  (admin, multipart optional mainImage)
exports.updateProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });

    const fields = [
      "type", "productName", "model", "purificationBy",
      "activatedMineralCartridgeMode", "storageVol", "dimensions",
      "onlineTdsMeter", "multiStage", "details", "price", "status",
    ];
    fields.forEach((f) => {
      if (req.body[f] !== undefined) product[f] = req.body[f];
    });

    if (req.file) {
      // remove old main image file
      if (product.mainImage) {
        const oldPath = path.join(__dirname, "..", "uploads", "products", product.mainImage);
        fs.existsSync(oldPath) && fs.unlink(oldPath, () => {});
      }
      product.mainImage = req.file.filename;
    }

    await product.save();
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// PATCH /api/products/:id/status  (admin, toggle Yes/No)
exports.toggleStatus = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });
    product.status = product.status === "Yes" ? "No" : "Yes";
    await product.save();
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// DELETE /api/products/:id  (admin)
exports.deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });

    const dir = path.join(__dirname, "..", "uploads", "products");
    [product.mainImage, ...product.images].filter(Boolean).forEach((f) => {
      const p = path.join(dir, f);
      fs.existsSync(p) && fs.unlink(p, () => {});
    });

    res.json({ message: "Product deleted" });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// POST /api/products/:id/images  (admin, multipart, field name: images[])
exports.addGalleryImages = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });

    const files = (req.files || []).map((f) => f.filename);
    product.images.push(...files);
    await product.save();
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// DELETE /api/products/:id/images/:filename  (admin)
exports.removeGalleryImage = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });

    product.images = product.images.filter((f) => f !== req.params.filename);
    await product.save();

    const p = path.join(__dirname, "..", "uploads", "products", req.params.filename);
    fs.existsSync(p) && fs.unlink(p, () => {});

    res.json(product);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};
