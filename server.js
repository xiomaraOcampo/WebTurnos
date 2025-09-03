import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import scheduleRoutes from "./routes/schedule.js";
import bookingRoutes from "./routes/booking.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());


//Routes
app.use("/api/schedules", scheduleRoutes);
app.use("/api/bookings", bookingRoutes);



// Conectar a MongoDB
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("MongoDB conectado"))
.catch(err => console.log(err));

app.get("/", (req, res) => {
  res.send("API de reservas funcionando 🚀");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Servidor en puerto ${PORT}`));




