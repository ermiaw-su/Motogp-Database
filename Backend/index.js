const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

// ROUTES
app.use("/teams", require("./routes/team.routes"));
app.use("/sponsors", require("./routes/sponsor.routes"));
app.use("/riders", require("./routes/rider.routes"));
app.use("/manufacturers", require("./routes/manufacturer.routes"));
// kalau ada:
app.use("/team-sponsors", require("./routes/teamSponsor.routes"));

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
