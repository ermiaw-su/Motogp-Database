const router = require("express").Router();
const pool = require("../db");

// ================= CREATE =================
router.post("/", async (req, res) => {
  const { id, name } = req.body;

  try {
    await pool.query(
      "SELECT insert_sponsor($1, $2)",
      [id, name]
    );

    res.status(201).json({ message: "Sponsor inserted" });
  } catch (err) {
    console.error("POSTGRES ERROR:", err.message);
    res.status(400).json({ error: err.message });
  }
});

// ================= READ =================
router.get("/", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM get_sponsors()"
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ================= UPDATE (NAME ONLY) =================
router.put("/", async (req, res) => {
  const { id, name } = req.body;

  try {
    await pool.query(
      "SELECT update_sponsor($1, $2)",
      [id, name]
    );

    res.json({ message: "Sponsor updated" });
  } catch (err) {
    console.error("UPDATE ERROR:", err.message);
    res.status(400).json({ error: err.message });
  }
});

// ================= DELETE =================
router.delete("/:id", async (req, res) => {
  try {
    await pool.query(
      "SELECT delete_sponsor($1)",
      [req.params.id]
    );

    res.json({ message: "Sponsor deleted" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
