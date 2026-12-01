const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const Admin = require("../models/Admin");

function signToken(admin) {
  return jwt.sign(
    { id: admin._id, username: admin.username, name: admin.name },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );
}

// POST /api/auth/login
exports.login = async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password) {
      return res.status(400).json({ message: "Username and password are required" });
    }

    const admin = await Admin.findOne({ username });
    if (!admin) {
      return res.status(401).json({ message: "Login details do not match" });
    }

    const match = await bcrypt.compare(password, admin.password);
    if (!match) {
      return res.status(401).json({ message: "Login details do not match" });
    }

    const token = signToken(admin);
    res.json({
      token,
      admin: { id: admin._id, username: admin.username, name: admin.name, role: admin.role },
    });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// GET /api/auth/me
exports.me = async (req, res) => {
  const admin = await Admin.findById(req.admin.id).select("-password");
  if (!admin) return res.status(404).json({ message: "Admin not found" });
  res.json(admin);
};

// PUT /api/auth/profile
exports.updateProfile = async (req, res) => {
  try {
    const { username, password, name } = req.body;
    const admin = await Admin.findById(req.admin.id);
    if (!admin) return res.status(404).json({ message: "Admin not found" });

    if (username) admin.username = username;
    if (name) admin.name = name;
    if (password) admin.password = await bcrypt.hash(password, 10);

    await admin.save();
    res.json({ message: "Profile updated", admin: { id: admin._id, username: admin.username, name: admin.name } });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};
