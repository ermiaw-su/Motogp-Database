const router = require("express").Router();
const pool = require("../db");

// CREATE
router.post("/", async (req, res) => {
  try {
    const { id, name, region } = req.body;
    await pool.query(
      "SELECT insert_manufacturer($1,$2,$3)",
      [id, name, region]
    );
    res.status(201).json({ message: "Manufacturer inserted" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// READ
router.get("/", async (req, res) => {
  const result = await pool.query("SELECT * FROM get_manufacturer()");
  res.json(result.rows);
});

// UPDATE
router.put("/:id", async (req, res) => {
  const { name, region } = req.body;
  await pool.query("SELECT update_manufacturer($1,$2,$3)", [
    req.params.id, name, region
  ]);
  res.json({ message: "Manufacturer updated" });
});

// DELETE
router.delete("/:id", async (req, res) => {
  await pool.query("SELECT delete_manufacturer($1)", [req.params.id]);
  res.json({ message: "Manufacturer deleted" });
});

module.exports = router;
