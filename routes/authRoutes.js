import express from "express";
import { registerUser, loginUser } from "../controllers/authController.js";
const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
console.log("Auth routes loaded");

export default router;
