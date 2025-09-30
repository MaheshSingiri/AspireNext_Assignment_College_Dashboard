const express = require("express");
const router = express.Router();
const { getDB } = require("../database/db");

// POST /reviews
router.post("/", async (req, res) => {
  const db = getDB();
  const { collegeId, rating, comment } = req.body;

  try {
    const result = await db.run(
      "INSERT INTO reviews (collegeId, rating, comment) VALUES (?, ?, ?)",
      [collegeId, rating, comment]
    );
    res.json({ id: result.lastID });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /reviews
router.get("/", async (req, res) => {
  const db = getDB();
  try {
    const rows = await db.all(`
      SELECT r.id, r.collegeId, r.rating, r.comment, r.createdAt, c.name as collegeName
      FROM reviews r
      JOIN colleges c ON r.collegeId = c.id
      ORDER BY r.createdAt DESC
    `);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
