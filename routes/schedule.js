import express from "express";
import { createSchedule, getSchedules, deleteSchedule } from "../controllers/scheduleController.js";
import { authMiddleware, adminMiddleware } from "../middleware/authMiddleware.js";

const router = express.Router();

// Solo admin puede crear y eliminar horarios
router.post("/", authMiddleware, adminMiddleware, createSchedule);
router.delete("/:id", authMiddleware, adminMiddleware, deleteSchedule);

// Cualquier usuario logueado puede ver los horarios
router.get("/", authMiddleware, getSchedules);

export default router;
