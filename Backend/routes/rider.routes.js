const router = require("express").Router();
const pool = require("../db");

//Create
router.post("/", async (req, res) => {
  try {
    const { id, name, age, team } = req.body;

    await pool.query(
      "SELECT insert_rider($1,$2,$3,$4)",
      [
        Number(id),
        name,
        Number(age),
        Number(team)
      ]
    );

    res.status(201).json({
      message: "Rider inserted successfully"
    });

  } catch (err) {
    console.error("POSTGRES ERROR (INSERT RIDER):", err.message);

    res.status(400).json({
      error: err.message
    });
  }
});

//Get
router.get("/", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM get_riders()"
    );

    res.json(result.rows);

  } catch (err) {
    console.error("POSTGRES ERROR (GET RIDERS):", err.message);

    res.status(500).json({
      error: err.message
    });
  }
});

//Update
router.put("/:id", async (req, res) => {
  try {
    const riderId = Number(req.params.id);
    const { team } = req.body;

    await pool.query(
      "SELECT update_rider($1,$2)",
      [
        riderId,
        Number(team)
      ]
    );

    res.status(200).json({
      message: "Rider updated successfully"
    });

  } catch (err) {
    console.error("POSTGRES ERROR (UPDATE RIDER):", err.message);

    res.status(400).json({
      error: err.message
    });
  }
});

//Delete
router.delete("/:id", async (req, res) => {
  try {
    const riderId = Number(req.params.id);

    await pool.query(
      "SELECT delete_rider($1)",
      [riderId]
    );

    res.json({
      message: "Rider deleted successfully"
    });

  } catch (err) {
    console.error("POSTGRES ERROR (DELETE RIDER):", err.message);

    res.status(400).json({
      error: err.message
    });
  }
});

module.exports = router;
