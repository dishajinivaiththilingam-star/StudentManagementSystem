const Course = require("../models/courseModel");

// ADD COURSE
const addCourse = async (req, res) => {

    try {

        const {
            course_name,
            duration,
            semester,
            fees,
            description,
        } = req.body;

        const course = await Course.create({

            course_name,

            duration,

            semester,

            fees,

            description,

        });

        res.status(201).json({

            message: "Course added successfully",

            course,

        });

    } catch (error) {

        res.status(500).json({

            message: error.message,

        });
    }
};

// GET COURSES
const getCourses = async (req, res) => {

    try {

        const courses = await Course.findAll({

            order: [["id", "DESC"]],

        });

        res.status(200).json(courses);

    } catch (error) {

        res.status(500).json({

            message: error.message,

        });
    }
};

// DELETE COURSE
const deleteCourse = async (req, res) => {

    try {

        const course = await Course.findByPk(
            req.params.id
        );

        if (!course) {

            return res.status(404).json({

                message: "Course not found",

            });
        }

        await course.destroy();

        res.status(200).json({

            message: "Course deleted successfully",

        });

    } catch (error) {

        res.status(500).json({

            message: error.message,

        });
    }
};

// UPDATE COURSE
const updateCourse = async (req, res) => {

    try {

        const course = await Course.findByPk(
            req.params.id
        );

        if (!course) {

            return res.status(404).json({

                message: "Course not found",

            });
        }

        await course.update(req.body);

        res.status(200).json({

            message: "Course updated successfully",

            course,

        });

    } catch (error) {

        res.status(500).json({

            message: error.message,

        });
    }
};

module.exports = {

    addCourse,

    getCourses,

    deleteCourse,

    updateCourse,

};