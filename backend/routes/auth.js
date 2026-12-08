const express = require("express");
const router = express.Router();
const pool = require("../config/db");

// POST /api/auth/check-editor
router.post("/check-editor", async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({ message: "Email required" });
    }

    const result = await pool.query(
      "SELECT id, role FROM users WHERE email = $1",
      [email]
    );

    if (result.rows.length === 0) {
      return res.json({ allowed: false });
    }

    return res.json({ allowed: true, role: result.rows[0].role });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;