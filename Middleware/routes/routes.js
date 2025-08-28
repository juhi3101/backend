
const express = require("express");
const router = express.Router();

// auth middleware
const auth = (req, res, next) => {
  console.log("I am inside auth middleware");
  req.user = { userId: 1, role: "student" }; // Dummy user

  if (req.user) {
    next();
  } else {
    return res.status(401).json({
      success: false,
      msg: "Not a valid user",
    });
  }
};

// student check
const isStudent = (req, res, next) => {
  console.log("I am inside student middleware");

  if (req.user.role === "student") {
    next();
  } else {
    return res.status(403).json({
      success: false,
      message: "Access denied: Only students allowed",
    });
  }
};

// admin check
const isAdmin = (req, res, next) => {
  console.log("I am inside admin middleware");

  if (req.user.role === "admin") {
    next();
  } else {
    return res.status(403).json({
      success: false,
      message: "Access denied: Only admins allowed",
    });
  }
};

// ✅ Routes now send responses
router.get("/student", auth, isStudent, (req, res) => {
  console.log("Inside student route");
  res.json({ success: true, message: "Welcome Student!" });
});

router.get("/admin", auth, isAdmin, (req, res) => {
  console.log("Inside admin route");
  res.json({ success: true, message: "Welcome Admin!" });
});

module.exports = router;

