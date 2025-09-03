import Schedule from "../models/Schedule.js";

// Crear horario (solo admin)
export const createSchedule = async (req, res) => {
  try {
    const { date, time } = req.body;

    const newSchedule = new Schedule({ date, time });
    await newSchedule.save();

    res.status(201).json({ message: "Horario creado", schedule: newSchedule });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Listar horarios disponibles
export const getSchedules = async (req, res) => {
  try {
    const schedules = await Schedule.find().sort({ date: 1, time: 1 });
    res.json(schedules);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Eliminar un horario (solo admin)
export const deleteSchedule = async (req, res) => {
  try {
    const { id } = req.params;
    await Schedule.findByIdAndDelete(id);
    res.json({ message: "Horario eliminado" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
