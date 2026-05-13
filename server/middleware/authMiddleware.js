const jwt = require("jsonwebtoken");

const Admin = require("../models/adminModel");

const protect = async (req, res, next) => {
  try {

    let token;

    // CHECK TOKEN
    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith("Bearer")
    ) {

      token = req.headers.authorization.split(" ")[1];

      // VERIFY TOKEN
      const decoded = jwt.verify(
        token,
        process.env.JWT_SECRET
      );

      // FIND ADMIN
      req.admin = await Admin.findByPk(decoded.id);

      next();

    } else {

      return res.status(401).json({
        message: "No token, authorization denied",
      });

    }

  } catch (error) {

    return res.status(401).json({
      message: "Token failed",
    });

  }
};

module.exports = {
  protect,
};