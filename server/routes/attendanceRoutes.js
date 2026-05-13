const express = require("express");

const router = express.Router();

const {

    addAttendance,

    getAttendance,

    deleteAttendance,

} = require("../controllers/attendanceController");


router.post("/", addAttendance);

router.get("/", getAttendance);
router.delete(
    "/:id",
    deleteAttendance
);

module.exports = router;