const express = require("express");

const router = express.Router();

const {
  createNotification,
  getNotifications,
} = require("../controllers/notificationController");

const {
  protect,
} = require("../middleware/authMiddleware");


// CREATE
router.post("/", protect, createNotification);


// GET
router.get("/", protect, getNotifications);

module.exports = router;