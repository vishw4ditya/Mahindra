const Branch = require("../models/Branch");

// GET /api/branches
exports.getBranches = async (req, res) => {
  try {
    const branches = await Branch.find().sort({ createdAt: -1 });
    res.json(branches);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// POST /api/branches  (admin)
exports.createBranch = async (req, res) => {
  try {
    const { name, address, phone, email, mapEmbedUrl } = req.body;
    if (!name) return res.status(400).json({ message: "Branch name is required" });
    const branch = await Branch.create({ name, address, phone, email, mapEmbedUrl });
    res.status(201).json(branch);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// PUT /api/branches/:id  (admin)
exports.updateBranch = async (req, res) => {
  try {
    const branch = await Branch.findById(req.params.id);
    if (!branch) return res.status(404).json({ message: "Branch not found" });

    const fields = ["name", "address", "phone", "email", "mapEmbedUrl"];
    fields.forEach((f) => {
      if (req.body[f] !== undefined) branch[f] = req.body[f];
    });

    await branch.save();
    res.json(branch);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// DELETE /api/branches/:id  (admin)
exports.deleteBranch = async (req, res) => {
  try {
    const branch = await Branch.findByIdAndDelete(req.params.id);
    if (!branch) return res.status(404).json({ message: "Branch not found" });
    res.json({ message: "Branch deleted" });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};
