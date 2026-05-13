const { DataTypes } = require("sequelize");

const sequelize = require("../config/db");

const Attendance = sequelize.define("Attendance", {

    student_id: {

        type: DataTypes.INTEGER,

        allowNull: false,

    },

    subject: {

        type: DataTypes.STRING,

    },

    attendance_date: {

        type: DataTypes.DATEONLY,

    },

    status: {

        type: DataTypes.STRING,

    },

});


// IMPORT STUDENT MODEL
const Student = require("./studentModel");


// RELATION
Attendance.belongsTo(Student, {

    foreignKey: "student_id",

});


module.exports = Attendance;