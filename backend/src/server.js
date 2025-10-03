import express, { request, response } from "express";
import taskRoutes from "./routes/taskRoutes.js";
import { connectDB } from "./config/db.js";
import dotenv from "dotenv";
import cors from "cors";

dotenv.config();

const PORT = process.env.PORT || 5001;

const app = express();

// Add middlewares
app.use(express.json());
app.use(cors({ origin: "http://localhost:5173" }));

app.use("/api/tasks", taskRoutes);

connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Server starting on port: ${PORT}`);
    });
});
