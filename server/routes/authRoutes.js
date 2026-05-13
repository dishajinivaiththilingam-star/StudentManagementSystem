const express = require("express");

const router = express.Router();

const {
  registerAdmin,
  loginAdmin,
} = require("../controllers/authController");

const {
  protect,
} = require("../middleware/authMiddleware");


// REGISTER
router.post("/register", registerAdmin);

// LOGIN
router.post("/login", loginAdmin);


// PROTECTED ROUTE
router.get("/profile", protect, (req, res) => {

  res.status(200).json({
    message: "Protected Route Accessed",
    admin: req.admin,
  });

});

module.exports = router;