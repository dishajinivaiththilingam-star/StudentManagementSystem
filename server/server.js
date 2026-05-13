require("dotenv").config();

const express = require("express");
const path = require("path");

const app = require("./app");
const sequelize = require("./config/db");

const PORT = process.env.PORT || 5000;

// STATIC FOLDER
app.use(
  "/uploads",
  express.static(path.join(__dirname, "uploads"))
);

sequelize
  .authenticate()
  .then(() => {
    console.log("Database Connected");

    return sequelize.sync();
  })
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.log(err);
  });