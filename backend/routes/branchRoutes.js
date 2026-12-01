const express = require("express");
const router = express.Router();
const requireAdmin = require("../middleware/auth");
const ctrl = require("../controllers/branchController");

router.get("/", ctrl.getBranches); // public
router.post("/", requireAdmin, ctrl.createBranch);
router.put("/:id", requireAdmin, ctrl.updateBranch);
router.delete("/:id", requireAdmin, ctrl.deleteBranch);

module.exports = router;
