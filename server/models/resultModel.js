const { DataTypes } = require("sequelize");

const sequelize = require("../config/db");

const Result = sequelize.define("Result", {

    student_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
    },

    subject: {
        type: DataTypes.STRING,
    },

    marks: {
        type: DataTypes.INTEGER,
    },

    grade: {
        type: DataTypes.STRING,
    },

    gpa: {
        type: DataTypes.FLOAT,
    },

    semester: {
        type: DataTypes.STRING,
    },

}, {
    tableName: "results",
    timestamps: false,
});

module.exports = Result;