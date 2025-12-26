const express = require("express");
const userController = require("../controllers/user");
const movieController = require("../controllers/movie");


const { verify, verifyAdmin, isLoggedIn } = require('../auth.js');

const router = express.Router();

router.post("/register", userController.registerUser);

router.post("/login", userController.loginUser);


module.exports = router;