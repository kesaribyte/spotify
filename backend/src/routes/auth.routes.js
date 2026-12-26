
const express = require("express");
const authController = require("../controllers/auth.controller");
const authMiddleware = require("../middlewares/auth.middlesware");

const router = express.Router();

router.post("/register", authController.registerUser);

router.post("/login", authController.loginUser);

router.get(
    "/me",
    authMiddleware.authMiddleware,
    authController.getCurrentUser
);

router.post("/logout", authController.logoutUser);

module.exports = router;
