const express = require("express");
const router = express.Router();
const requireAdmin = require("../middleware/auth");
const { login, me, updateProfile } = require("../controllers/authController");

router.post("/login", login);
router.get("/me", requireAdmin, me);
router.put("/profile", requireAdmin, updateProfile);

module.exports = router;
