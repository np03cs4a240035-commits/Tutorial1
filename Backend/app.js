import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";

import dbConnection from "./src/config/db.js";
import movieRoutes from "./src/routes/movieRoutes.js";
import authRoutes from "./src/routes/authRoutes.js";
import aiRoutes from "./src/routes/aiRoutes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// CORS
const allowedOrigins = [
  "http://localhost:5173",
  process.env.FRONTEND_URL,
].filter(Boolean);

app.use(
  cors({
    origin: function (origin, callback) {
      if (!origin) return callback(null, true);

      if (allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      return callback(new Error("CORS origin not allowed"));
    },
    credentials: true,
  })
);

app.use(express.json());
app.use(cookieParser());

// Health Route
app.get("/health", (req, res) => {
  res.json({
    ok: true,
    message: "Backend is running",
    aiConfigured: Boolean(process.env.GEMINI_API_KEY),
  });
});

// Routes
app.use(movieRoutes);
app.use("/auth", authRoutes);
app.use("/ai", aiRoutes);

// Start Server
async function startServer() {
  try {
    await dbConnection();

    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
    });
  } catch (err) {
    console.log(err);
  }
}

startServer();