import mongoose from "mongoose";

const scheduleSchema = new mongoose.Schema({
  date: {
    type: Date,
    required: true
  },
  time: {
    type: String, // Ej: "10:00 AM"
    required: true
  },
  available: {
    type: Boolean,
    default: true
  }
}, { timestamps: true });

export default mongoose.model("Schedule", scheduleSchema);
