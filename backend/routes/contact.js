import { Router } from "express";
import Lead from "../models/Lead.js";

const router = Router();

// POST /api/contact  – save a new lead
router.post("/", async (req, res) => {
  try {
    const { name, email, company, interest, message } = req.body || {};
    const lead = await Lead.create({ name, email, company, interest, message });
    res.status(201).json({ success: true, id: lead._id });
  } catch (err) {
    if (err.name === "ValidationError") {
      const first = Object.values(err.errors)[0]?.message || "Invalid input";
      return res.status(400).json({ success: false, message: first });
    }
    console.error("Contact error:", err);
    res.status(500).json({ success: false, message: "Server error. Please try again later." });
  }
});

export default router;
