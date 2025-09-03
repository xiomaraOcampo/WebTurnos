import Booking from "../models/Booking.js";
import Schedule from "../models/Schedule.js";

// Crear una reserva
export const createBooking = async (req, res) => {
  try {
    const { scheduleId } = req.body;
    const userId = req.user.id;

    // Buscar horario
    const schedule = await Schedule.findById(scheduleId);
    if (!schedule) {
      return res.status(404).json({ message: "Horario no encontrado" });
    }

    if (!schedule.available) {
      return res.status(400).json({ message: "Este horario ya está ocupado" });
    }

    // Crear reserva
    const booking = new Booking({
      user: userId,
      schedule: scheduleId
    });
    await booking.save();

    // Marcar horario como ocupado
    schedule.available = false;
    await schedule.save();

    res.status(201).json({ message: "Reserva confirmada", booking });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Listar reservas de un usuario
export const getUserBookings = async (req, res) => {
  try {
    const userId = req.user.id;
    const bookings = await Booking.find({ user: userId }).populate("schedule");
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Listar todas las reservas (solo admin)
export const getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate("user", "name email")
      .populate("schedule");
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Cancelar una reserva
export const cancelBooking = async (req, res) => {
  try {
    const { id } = req.params;

    const booking = await Booking.findById(id).populate("schedule");
    if (!booking) {
      return res.status(404).json({ message: "Reserva no encontrada" });
    }

    // Solo el usuario dueño o un admin puede cancelar
    if (booking.user.toString() !== req.user.id && req.user.role !== "admin") {
      return res.status(403).json({ message: "No autorizado" });
    }

    booking.status = "cancelled";
    await booking.save();

    // Liberar el horario otra vez
    const schedule = booking.schedule;
    schedule.available = true;
    await schedule.save();

    res.json({ message: "Reserva cancelada", booking });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
