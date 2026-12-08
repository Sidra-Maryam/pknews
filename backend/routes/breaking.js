const express = require("express");
const router = express.Router();
const pool = require("../config/db");
const requireAuth = require("../middleware/requireAuth");

const getLang = (value) => (value === "ur" ? "ur" : "en");

// GET /api/breaking?lang=en|ur (public)
router.get("/", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM breaking_news WHERE is_active = true AND lang = $1 ORDER BY created_at DESC",
      [getLang(req.query.lang)]
    );
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// POST /api/breaking (editor only)
router.post("/", requireAuth, async (req, res) => {
  try {
    const text = (req.body.text || "").toString().trim().slice(0, 300);
    if (!text) return res.status(400).json({ message: "Text required" });

    const result = await pool.query(
      "INSERT INTO breaking_news (text, lang) VALUES ($1, $2) RETURNING *",
      [text, getLang(req.body.lang)]
    );
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// DELETE /api/breaking/:id (editor only)
router.delete("/:id", requireAuth, async (req, res) => {
  try {
    await pool.query("DELETE FROM breaking_news WHERE id = $1", [req.params.id]);
    res.json({ message: "Deleted" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;