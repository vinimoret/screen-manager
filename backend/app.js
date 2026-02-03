const express = require("express");
const app = express();
const mediaRoutes = require("./src/api/media");
const userRoutes = require("./src/api/user");
const sequelize = require("./src/config/database");
const cors = require("cors");

const PORT = process.env.PORT || 8000;

app.use(express.json());
app.use(cors());

app.use("/api", mediaRoutes);
app.use("/api", userRoutes);

app.listen(PORT, () => {
  sequelize.sync().then(() => {
    console.log(`Example app listening on port ${PORT}`);
  });
});
