const Student = require("../models/studentModel");

const sendEmail =
require("./emailController");


// ADD STUDENT
const addStudent = async (req, res) => {

    try {

        const {

            student_id,
            full_name,
            email,
            phone,
            gender,
            dob,
            address,
            course_id,
            status,

        } = req.body;

        // IMAGE
        const profile_image =
            req.file
                ? req.file.filename
                : null;

        // CREATE STUDENT
        const student =
            await Student.create({

                student_id,
                full_name,
                email,
                phone,
                gender,
                dob,
                address,
                course_id,
                status,
                profile_image,

            });

        // SEND EMAIL
        await sendEmail(

            email,

            "Welcome to Student Management System",

            `Hello ${full_name},

Welcome to our institution.

Your Student ID: ${student_id}

Thank You.`

        );

        // RESPONSE
        res.status(201).json({

            success: true,

            message:
                "Student added successfully",

            student,

        });

    } catch (error) {

        res.status(500).json({

            success: false,

            message: error.message,

        });

    }
};


// GET ALL STUDENTS
const getStudents = async (req, res) => {

    try {

        const students =
            await Student.findAll();

        res.status(200).json(
            students
        );

    } catch (error) {

        res.status(500).json({

            message: error.message,

        });

    }
};


// DELETE STUDENT
const deleteStudent = async (req, res) => {

    try {

        const student =
            await Student.findByPk(
                req.params.id
            );

        if (!student) {

            return res.status(404).json({

                message:
                    "Student not found",

            });
        }

        await student.destroy();

        res.status(200).json({

            message:
                "Student deleted successfully",

        });

    } catch (error) {

        res.status(500).json({

            message: error.message,

        });

    }
};


// UPDATE STUDENT
const updateStudent = async (req, res) => {

    try {

        const student =
            await Student.findByPk(
                req.params.id
            );

        if (!student) {

            return res.status(404).json({

                message:
                    "Student not found",

            });
        }

        await student.update(req.body);

        res.status(200).json({

            message:
                "Student updated successfully",

            student,

        });

    } catch (error) {

        res.status(500).json({

            message: error.message,

        });

    }
};


const getStudentById = async (req, res) => {

    try {

        const student =
            await Student.findByPk(
                req.params.id
            );

        if (!student) {

            return res.status(404).json({

                message:
                    "Student not found",

            });
        }

        res.status(200).json(student);

    } catch (error) {

        res.status(500).json({

            message: error.message,

        });
    }
};

module.exports = {

    addStudent,

    getStudents,

    getStudentById,

    deleteStudent,

    updateStudent,

};