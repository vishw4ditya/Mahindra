const ContactUs = require("../models/ContactUs");

// POST /api/contact  (public)
exports.createMessage = async (req, res) => {
  try {
    const { name, email, number, subject, message } = req.body;
    if (!name || !number || !message) {
      return res.status(400).json({ message: "Name, number and message are required" });
    }
    const doc = await ContactUs.create({ name, email, number, subject, message });
    res.status(201).json(doc);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// GET /api/contact  (admin)
exports.getMessages = async (req, res) => {
  try {
    const messages = await ContactUs.find().sort({ createdAt: -1 });
    res.json(messages);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};
