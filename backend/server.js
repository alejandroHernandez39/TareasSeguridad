import express from "express";
import taskRoutes from "./routes/taskRoutes.js";
import connectDB from "./config/db.js";
import cors from "cors";
import cookieParser from "cookie-parser";

const app = express();
app.use(express.json());

app.use(cors(
    {origin: 'http://localhost:5173',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    credentials: true}
));

app.use(cookieParser());

connectDB();

app.use("/api/tasks", taskRoutes);

app.listen(4000, () => console.log("Servidor corriendo en puerto 4000"));
