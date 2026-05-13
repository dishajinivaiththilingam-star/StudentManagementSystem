const Attendance = require("../models/attendanceModel");


// ADD ATTENDANCE
const addAttendance = async (req, res) => {

    try {

        const {
            student_id,
            subject,
            attendance_date,
            status,
        } = req.body;

        const attendance = await Attendance.create({

            student_id,
            subject,
            attendance_date,
            status,

        });

        res.status(201).json({

            success: true,
            message: "Attendance Added Successfully",
            attendance,

        });

    } catch (error) {

        res.status(500).json({

            success: false,
            message: error.message,

        });
    }
};


// GET ALL ATTENDANCE
const getAttendance = async (req, res) => {

    try {

        const Student =
            require("../models/studentModel");

        const attendance =
            await Attendance.findAll({

                include: [

                    {

                        model: Student,

                        attributes: [

                            "full_name",

                            "student_id",

                        ],

                    },

                ],

            });

        res.status(200).json(
            attendance
        );

    } catch (error) {

        res.status(500).json({

            message: error.message,

        });

    }
};

const deleteAttendance = async (req, res) => {

    try {

        const attendance =
            await Attendance.findByPk(
                req.params.id
            );

        if (!attendance) {

            return res.status(404).json({

                message:
                    "Attendance not found",

            });
        }

        await attendance.destroy();

        res.status(200).json({

            message:
                "Attendance deleted successfully",

        });

    } catch (error) {

        res.status(500).json({

            message: error.message,

        });

    }
};



module.exports = {

    addAttendance,

    getAttendance,

    deleteAttendance,

};