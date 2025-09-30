const express = require("express");
const router = express.Router();
const { getDB } = require("../database/db");

// POST /favorites
router.post("/", async (req, res) => {
  const db = getDB();
  const { collegeId } = req.body;
  try {
    const result = await db.run("INSERT INTO favorites (collegeId) VALUES (?)", [collegeId]);
    res.json({ favId: result.lastID });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /favorites
router.get("/", async (req, res) => {
  const db = getDB();
  try {
    const rows = await db.all(`
      SELECT f.id as favId, c.*
      FROM favorites f
      JOIN colleges c ON f.collegeId = c.id
    `);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE /favorites/:id
router.delete("/:id", async (req, res) => {
  const db = getDB();
  const { id } = req.params;
  try {
    const result = await db.run("DELETE FROM favorites WHERE id=?", [id]);
    res.json({ deleted: result.changes });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
