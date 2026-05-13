const { DataTypes } = require("sequelize");

const sequelize = require("../config/db");

const Student = sequelize.define(
  "Student",
  {
    student_id: {
      type: DataTypes.STRING,
    },

    full_name: {
      type: DataTypes.STRING,
    },

    email: {
      type: DataTypes.STRING,
    },

    phone: {
      type: DataTypes.STRING,
    },

    gender: {
      type: DataTypes.STRING,
    },

    dob: {
      type: DataTypes.DATE,
    },

    address: {
      type: DataTypes.TEXT,
    },

    course_id: {
      type: DataTypes.INTEGER,
    },

    profile_image: {
      type: DataTypes.TEXT,
    },

    status: {
      type: DataTypes.STRING,
      defaultValue: "active",
    },
  },
  {
    tableName: "students",

    timestamps: false,
  }
);

module.exports = Student;