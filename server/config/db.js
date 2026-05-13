const mysql = require("mysql");
require('dotenv').config()

const { Sequelize } = require("sequelize");

const sequelize = new Sequelize(
  process.env.DatabaseName,
  process.env.DatabaseUser,
  process.env.DatabasePassword,
  {
    host: process.env.DatabaseHost,
    dialect: "mysql",
  }
);

module.exports = sequelize;