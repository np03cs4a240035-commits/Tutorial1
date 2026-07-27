import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";

import dbConnection from "./src/config/db.js";
import movieRoutes from "./src/routes/movieRoutes.js";
import authRoutes from "./src/routes/authRoutes.js";

dotenv.config();

const app = express();

const PORT = process.env.PORT || 3001;

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.use(express.json());
app.use(cookieParser());

app.get('/health',(req,res) => res.status(200).json({ ok: true }))

app.use(movieRoutes);
app.use("/auth", authRoutes);

async function startServer() {
  try {
    await dbConnection();

    app.listen(PORT, () => {
      console.log(`Backend is running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error);
  }
}

startServer();