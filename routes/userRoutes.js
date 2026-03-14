const express = require("express");
const router = express.Router();
const { body } = require("express-validator");

const {
  registerUser,
  loginUser,
  getUsers,
  deleteUser,
  getUserProfile,
  updateUserProfile,
  updateUserRole
} = require("../controllers/userController");

const { protect, admin } = require("../middleware/authMiddleware");


// REGISTER
router.post(
  "/register",
  [
    body("username")
      .notEmpty()
      .withMessage("Username is required"),

    body("email")
      .isEmail()
      .withMessage("Please enter a valid email"),

    body("password")
      .isLength({ min: 6 })
      .withMessage("Password must be at least 6 characters"),
  ],
  registerUser
);


// LOGIN
router.post(
  "/login",
  [
    body("email")
      .isEmail()
      .withMessage("Please enter a valid email"),

    body("password")
      .notEmpty()
      .withMessage("Password is required"),
  ],
  loginUser
);


// ADMIN ROUTES
router.get("/", protect, admin, getUsers);
router.delete("/:id", protect, admin, deleteUser);
router.patch("/:id/role", protect, admin, updateUserRole);


// PROFILE ROUTES
router.get("/profile", protect, getUserProfile);
router.put("/profile", protect, updateUserProfile);


module.exports = router;