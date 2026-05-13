const Student = require("../models/studentModel");

const Course = require("../models/courseModel");

const Attendance = require("../models/attendanceModel");

const Result = require("../models/resultModel");


const getDashboardStats = async (req, res) => {

    try {

        const totalStudents =
            await Student.count();

        const totalCourses =
            await Course.count();

        const totalAttendance =
            await Attendance.count();

        const totalResults =
            await Result.count();


        res.status(200).json({

            totalStudents,

            totalCourses,

            totalAttendance,

            totalResults,

        });

    } catch (error) {

        console.log(error);

        res.status(500).json({

            message: "Server Error",

        });
    }
};

module.exports = {

    getDashboardStats,

};