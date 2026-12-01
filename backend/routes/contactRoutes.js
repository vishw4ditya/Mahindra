const express = require("express");
const router = express.Router();
const requireAdmin = require("../middleware/auth");
const ctrl = require("../controllers/contactController");

router.post("/", ctrl.createMessage); // public
router.get("/", requireAdmin, ctrl.getMessages);

module.exports = router;
