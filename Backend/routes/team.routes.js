const express = require("express");
const router = express.Router();
const pool = require("../db");

// ================= CREATE TEAM =================
router.post("/", async (req, res) => {
  try {
    const { id, name, manufacture, category, region } = req.body;

    await pool.query(
      "SELECT insert_team($1,$2,$3,$4,$5)",
      [id, name, manufacture, category, region]
    );

    res.status(201).json({ message: "Team inserted" });
  } catch (err) {
    console.error(err.message);
    res.status(400).json({ error: err.message });
  }
});

// ================= GET ALL TEAMS =================
router.get("/", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM get_teams()");
    res.json(result.rows);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: err.message });
  }
});

// ================= UPDATE TEAM NAME =================
router.put("/:id", async (req, res) => {
  try {
    const { name } = req.body;

    await pool.query(
      "SELECT update_team($1,$2)",
      [req.params.id, name]
    );

    res.json({ message: "Team updated" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// ================= DELETE TEAM =================
router.delete("/:id", async (req, res) => {
  try {
    await pool.query(
      "SELECT delete_team($1)",
      [req.params.id]
    );

    res.json({ message: "Team deleted" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
