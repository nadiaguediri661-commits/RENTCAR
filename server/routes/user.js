import express from "express";
import { register, login, getUserProfile, getAllUsers } from "../controllers/user.js";

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.get("/", getAllUsers);
router.get("/:id", getUserProfile);

export default router;