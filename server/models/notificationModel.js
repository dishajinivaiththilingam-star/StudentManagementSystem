const { DataTypes } = require("sequelize");

const sequelize = require("../config/db");

const Notification = sequelize.define(
  "Notification",
  {
    title: {
      type: DataTypes.STRING,
    },

    message: {
      type: DataTypes.TEXT,
    },

    type: {
      type: DataTypes.STRING,
    },
  },
  {
    tableName: "notifications",

    timestamps: false,
  }
);

module.exports = Notification;