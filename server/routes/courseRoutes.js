const express = require("express");

const router = express.Router();

const {

    addCourse,

    getCourses,

    deleteCourse,

    updateCourse,

} = require("../controllers/courseController");

const { protect } = require("../middleware/authMiddleware");

// ROUTES
router.post("/", protect, addCourse);

router.get("/", protect, getCourses);

router.delete("/:id", protect, deleteCourse);

router.put("/:id", protect, updateCourse);

module.exports = router;