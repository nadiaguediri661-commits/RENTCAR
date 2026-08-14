import express from "express";
import { getAllcars, addcar, deletecar,getCarById, updatecar } from "../controllers/car.js";

const router = express.Router();

router.get("/", getAllcars);
router.get("/:id",getCarById)
router.post("/", addcar);
router.put("/:id", updatecar);
router.delete("/:id", deletecar);

export default router;