const { DataTypes } = require("sequelize");

const sequelize = require("../config/db");

const Admin = sequelize.define(
  "Admin",
  {
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    email: {
      type: DataTypes.STRING,
      unique: true,
      allowNull: false,
    },

    password: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    role: {
      type: DataTypes.STRING,
      defaultValue: "admin",
    },
  },
  {
    timestamps: false,
  }
);

module.exports = Admin;