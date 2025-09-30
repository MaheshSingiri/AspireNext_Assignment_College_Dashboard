const express = require("express");
const router = express.Router();
const { getDB } = require("../database/db");

// GET /colleges?location=&course=&minFee=&maxFee=&search=&sort=
router.get("/", async (req, res) => {
  const db = getDB();
  const { location, course, minFee, maxFee, search, sort } = req.query;

  let query = "SELECT * FROM colleges WHERE 1=1";
  const params = [];

  if (location) { query += " AND location=?"; params.push(location); }
  if (course) { query += " AND course=?"; params.push(course); }
  if (minFee) { query += " AND fee>=?"; params.push(minFee); }
  if (maxFee) { query += " AND fee<=?"; params.push(maxFee); }
  if (search) { query += " AND name LIKE ?"; params.push(`%${search}%`); }

  if (sort === "fee_asc") query += " ORDER BY fee ASC";
  else if (sort === "fee_desc") query += " ORDER BY fee DESC";

  try {
    const rows = await db.all(query, params);
    res.json({ data: rows });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
