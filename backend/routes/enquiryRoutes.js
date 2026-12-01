const express = require("express");
const router = express.Router();
const requireAdmin = require("../middleware/auth");
const ctrl = require("../controllers/enquiryController");

router.post("/", ctrl.createEnquiry); // public
router.get("/", requireAdmin, ctrl.getEnquiries);

module.exports = router;
