import express from "express";
import { createRental, getUserRentals, getAllRentals, cancelRental } from "../controllers/rental.js";
import verifyToken from "../middleware/auth.js";

const router = express.Router();

router.post("/",verifyToken, createRental);
router.get("/", getAllRentals);
router.get("/user/:userId", getUserRentals);
router.put("/cancel/:id", cancelRental);

export default router;