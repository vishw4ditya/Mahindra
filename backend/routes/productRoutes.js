const express = require("express");
const router = express.Router();
const requireAdmin = require("../middleware/auth");
const upload = require("../middleware/upload");
const ctrl = require("../controllers/productController");

// Public
router.get("/", ctrl.getProducts);
router.get("/code/:productCode", ctrl.getProductByCode);
router.get("/:id", ctrl.getProductById);

// Admin
router.post("/", requireAdmin, upload.single("mainImage"), ctrl.createProduct);
router.put("/:id", requireAdmin, upload.single("mainImage"), ctrl.updateProduct);
router.patch("/:id/status", requireAdmin, ctrl.toggleStatus);
router.delete("/:id", requireAdmin, ctrl.deleteProduct);
router.post("/:id/images", requireAdmin, upload.array("images", 10), ctrl.addGalleryImages);
router.delete("/:id/images/:filename", requireAdmin, ctrl.removeGalleryImage);

module.exports = router;
