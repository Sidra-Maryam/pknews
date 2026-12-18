const express = require("express");
const router = express.Router();
const pool = require("../config/db");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const multer = require("multer");
const rateLimit = require("express-rate-limit");
const cloudinary = require("../config/cloudinary");
const requireAuth = require("../middleware/requireAuth");
const { cleanContent, cleanImageUrl } = require("../utils/sanitize");

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    if (["image/jpeg", "image/png", "image/webp"].includes(file.mimetype)) cb(null, true);
    else cb(new Error("Only JPG, PNG or WEBP images allowed"));
  },
});

const PLACEMENTS = ["hero", "featured", "sidebar", "grid"];

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  skipSuccessfulRequests: true,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: "Too many failed logins. Try again in 15 minutes." },
});

// POST /api/editor/login
router.post("/login", loginLimiter, async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password required" });
    }

    const result = await pool.query(
      "SELECT * FROM users WHERE email = $1",
      [email]
    );

    if (result.rows.length === 0) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const user = result.rows[0];
    const match = await bcrypt.compare(password, user.password);

    if (!match) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign(
      { id: user.id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    res.json({ message: "Login successful", role: user.role });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// POST /api/editor/logout
router.post("/logout", (req, res) => {
  const isProd = process.env.NODE_ENV === "production";
  res.clearCookie("token", {
    httpOnly: true,
    secure: isProd,
    sameSite: isProd ? "none" : "lax",
  });
  res.json({ message: "Logged out" });
});

// GET /api/editor/me
router.get("/me", requireAuth, (req, res) => {
  res.json({ id: req.user.id, role: req.user.role });
});

// GET /api/editor/articles — get all articles (editor only)
router.get("/articles", requireAuth, async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT a.id, a.title, a.slug, a.is_published, a.created_at,
             c.name as category
      FROM articles a
      LEFT JOIN categories c ON a.category_id = c.id
      ORDER BY a.created_at DESC
    `);
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// DELETE /api/editor/articles/:id
router.delete("/articles/:id", requireAuth, async (req, res) => {
  try {
    const { id } = req.params;
    await pool.query("DELETE FROM articles WHERE id = $1", [id]);
    res.json({ message: "Deleted" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});
// POST /api/editor/articles — create new article
router.post("/articles", requireAuth, async (req, res) => {
  try {
    const { title, content, excerpt, category_id, is_published, image_url, tags, placement, lang } = req.body;

    if (!title || !content) {
      return res.status(400).json({ message: "Title and content are required" });
    }

    // Urdu titles have no a-z letters, so fall back to "article"
    const base = title.toLowerCase()
      .replace(/[^a-z0-9 ]/g, "")
      .trim()
      .replace(/\s+/g, "-") || "article";
    const slug = base + "-" + Date.now();

    const result = await pool.query(`
      INSERT INTO articles (title, slug, content, excerpt, category_id, is_published, published_at, image_url, tags, placement, author_id, lang)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)
      RETURNING id
    `, [
      title, slug, cleanContent(content), excerpt,
      category_id || null,
      is_published,
      is_published ? new Date() : null,
      cleanImageUrl(image_url),
      (tags || "").slice(0, 500),
      PLACEMENTS.includes(placement) ? placement : "grid",
      req.user.id,
      lang === "ur" ? "ur" : "en"
    ]);

    res.json({ message: "Article created", id: result.rows[0].id });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});
// GET /api/editor/articles/:id
router.get("/articles/:id", requireAuth, async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT id, title, content, excerpt, category_id, is_published, image_url, tags, placement, lang FROM articles WHERE id = $1",
      [req.params.id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Article not found" });
    }
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// PUT /api/editor/articles/:id
router.put("/articles/:id", requireAuth, async (req, res) => {
  try {
    const { title, content, excerpt, category_id, is_published, image_url, tags, placement, lang } = req.body;
    if (!title || !content) {
      return res.status(400).json({ message: "Title and content are required" });
    }

    const result = await pool.query(`
      UPDATE articles
      SET title = $1, content = $2, excerpt = $3, category_id = $4,
          is_published = $5,
          published_at = CASE
            WHEN $5 = true AND published_at IS NULL THEN NOW()
            ELSE published_at
          END,
          image_url = $6,
          tags = $7,
          placement = $8,
          lang = $9,
          updated_at = NOW()
      WHERE id = $10
      RETURNING id
    `, [
      title, cleanContent(content), excerpt, category_id || null, is_published,
      cleanImageUrl(image_url), (tags || "").slice(0, 500),
      PLACEMENTS.includes(placement) ? placement : "grid",
      lang === "ur" ? "ur" : "en",
      req.params.id
    ]);

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Article not found" });
    }
    res.json({ message: "Article updated" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});
// POST /api/editor/upload
router.post("/upload", requireAuth, (req, res) => {
  upload.single("image")(req, res, (err) => {
    if (err) return res.status(400).json({ message: err.message });
    if (!req.file) return res.status(400).json({ message: "No file uploaded" });

    cloudinary.uploader
      .upload_stream({ folder: "PKNews" }, (error, result) => {
        if (error) {
          console.error("Cloudinary error:", error);
          return res.status(500).json({ message: "Upload failed" });
        }
        res.json({ url: result.secure_url });
      })
      .end(req.file.buffer);
  });
});

module.exports = router;