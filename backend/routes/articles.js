const express = require("express");
const router = express.Router();
const pool = require("../config/db");
const { cleanContent } = require("../utils/sanitize");

const getLang = (req) => (req.query.lang === "ur" ? "ur" : "en");

const CATEGORY_NAME = `CASE WHEN a.lang = 'ur' THEN COALESCE(c.name_ur, c.name) ELSE c.name END`;

// GET /api/articles?lang=en|ur
router.get("/", async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT a.id, a.title, a.slug, a.excerpt, a.image_url, a.placement,
             a.published_at, ${CATEGORY_NAME} AS category, u.name AS author
      FROM articles a
      LEFT JOIN categories c ON a.category_id = c.id
      LEFT JOIN users u ON a.author_id = u.id
      WHERE a.is_published = true AND a.lang = $1
      ORDER BY a.published_at DESC
    `, [getLang(req)]);
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// GET /api/articles/category/:slug?lang=en|ur
router.get("/category/:slug", async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT a.id, a.title, a.slug, a.excerpt, a.image_url,
             a.published_at, ${CATEGORY_NAME} AS category, u.name AS author
      FROM articles a
      LEFT JOIN categories c ON a.category_id = c.id
      LEFT JOIN users u ON a.author_id = u.id
      WHERE c.slug = $1 AND a.is_published = true AND a.lang = $2
      ORDER BY a.published_at DESC
    `, [req.params.slug, getLang(req)]);
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// GET /api/articles/search?q=term&lang=en|ur
router.get("/search", async (req, res) => {
  try {
    const q = (req.query.q || "").toString().trim().slice(0, 100);
    if (!q) return res.json([]);

    const term = `%${q.replace(/[\\%_]/g, "\\$&")}%`;
    const result = await pool.query(`
      SELECT a.id, a.title, a.slug, a.excerpt, a.image_url,
             a.published_at, ${CATEGORY_NAME} AS category, u.name AS author
      FROM articles a
      LEFT JOIN categories c ON a.category_id = c.id
      LEFT JOIN users u ON a.author_id = u.id
      WHERE a.is_published = true AND a.lang = $2
        AND (a.title ILIKE $1 OR a.excerpt ILIKE $1 OR a.content ILIKE $1 OR a.tags ILIKE $1)
      ORDER BY a.published_at DESC
      LIMIT 50
    `, [term, getLang(req)]);
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// GET /api/articles/:slug/related (same language as the article)
router.get("/:slug/related", async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT a.id, a.title, a.slug, a.excerpt, a.image_url,
             a.published_at, ${CATEGORY_NAME} AS category
      FROM articles a
      LEFT JOIN categories c ON a.category_id = c.id
      WHERE a.is_published = true AND a.slug <> $1
        AND a.lang = (SELECT lang FROM articles WHERE slug = $1)
      ORDER BY (a.category_id = (SELECT category_id FROM articles WHERE slug = $1)) DESC NULLS LAST,
               a.published_at DESC
      LIMIT 4
    `, [req.params.slug]);
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// GET /api/articles/:slug — must be last
router.get("/:slug", async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT a.*, ${CATEGORY_NAME} AS category, u.name AS author
      FROM articles a
      LEFT JOIN categories c ON a.category_id = c.id
      LEFT JOIN users u ON a.author_id = u.id
      WHERE a.slug = $1 AND a.is_published = true
    `, [req.params.slug]);

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Article not found" });
    }
    const article = result.rows[0];
    article.content = cleanContent(article.content);
    res.json(article);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;