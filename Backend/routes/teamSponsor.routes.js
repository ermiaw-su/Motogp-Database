const express = require("express");
const router = express.Router();
const pool = require("../db");

//Get
router.get("/", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM get_team_sponsors()"
    );
    res.json(result.rows);
  } catch (err) {
    console.error(err.message);
    res.status(500).send(err.message);
  }
});

//Insert
router.post("/", async (req, res) => {
  const { team, sponsor, budget } = req.body;

  try {
    await pool.query(
      "SELECT insert_team_sponsor($1,$2,$3)",
      [team, sponsor, budget]
    );

    res.status(201).json({ message: "Team sponsor added" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

//Update
router.put("/", async (req, res) => {
  const { team, sponsor, budget } = req.body;

  try {
    await pool.query(
      "SELECT update_team_sponsor($1,$2,$3)",
      [team, sponsor, budget]
    );

    res.json({ message: "Team sponsor updated" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

//Delete
router.delete("/:team/:sponsor", async (req, res) => {
  const { team, sponsor } = req.params;

  try {
    await pool.query(
      "SELECT delete_team_sponsor($1,$2)",
      [team, sponsor]
    );

    res.json({ message: "Team sponsor deleted" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
