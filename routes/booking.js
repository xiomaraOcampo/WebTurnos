import express from "express";
import { createBooking, getUserBookings, getAllBookings, cancelBooking } from "../controllers/bookingController.js";
import { authMiddleware, adminMiddleware } from "../middleware/authMiddleware.js";

const router = express.Router();

// Crear reserva
router.post("/", authMiddleware, createBooking);

// Ver reservas del usuario logueado
router.get("/my", authMiddleware, getUserBookings);

// Ver todas las reservas (solo admin)
router.get("/", authMiddleware, adminMiddleware, getAllBookings);

// Cancelar una reserva
router.put("/:id/cancel", authMiddleware, cancelBooking);

export default router;
