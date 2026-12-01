const express = require("express");
const router = express.Router();
const requireAdmin = require("../middleware/auth");
const ctrl = require("../controllers/dashboardController");

router.get("/stats", requireAdmin, ctrl.getStats);

module.exports = router;
