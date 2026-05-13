const { DataTypes } = require("sequelize");

const sequelize = require("../config/db");

const Course = sequelize.define(
  "Course",
  {
    course_name: {
      type: DataTypes.STRING,
    },

    course_code: {
      type: DataTypes.STRING,
    },

    semester: {
      type: DataTypes.STRING,
    },

  },
  {
    tableName: "courses",

    timestamps: false,
  }
);

module.exports = Course;