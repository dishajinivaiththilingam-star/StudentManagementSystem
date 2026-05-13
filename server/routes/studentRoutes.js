const express = require("express");

const router = express.Router();

const {

  addStudent,

  getStudents,

  getStudentById,

  deleteStudent,

  updateStudent,

} = require("../controllers/studentController");

const {
  protect,
} = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");

// ADD STUDENT
router.post(
  "/",
  protect,
  upload.single("profile_image"),
  addStudent
);


// GET ALL STUDENTS
router.get("/", protect, getStudents);
router.get("/:id", getStudentById);

// DELETE STUDENT
router.delete("/:id", protect, deleteStudent);

// UPDATE STUDENT
router.put("/:id", protect, updateStudent);

module.exports = router;