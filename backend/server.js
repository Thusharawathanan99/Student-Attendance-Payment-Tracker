import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import path from "node:path";
import { fileURLToPath } from "node:url";

import connectDB from "./config/db.js";

import authRoutes from "./routes/authRoutes.js";
import studentRoutes from "./routes/studentRoutes.js";
import attendanceRoutes from "./routes/attendanceRoutes.js";
import paymentRoutes from "./routes/paymentRoutes.js";

import User from "./models/User.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.join(__dirname, ".env") });

async function seedAdminUser() {
  try {
    const existing = await User.findOne({ username: "admin" });
    if (!existing) {
      await User.create({ username: "admin", password: "admin123" });
      console.log("Admin user seeded: admin / admin123");
    }
  } catch (error) {
    console.error("Admin seed failed:", error);
  }
}

async function start() {
  const app = express();

  app.use(
    cors({
      origin: process.env.CORS_ORIGIN ? process.env.CORS_ORIGIN.split(",") : "*",
      credentials: true,
    })
  );
  app.use(express.json());

  await connectDB();
  if (process.env.MONGO_URI) {
    await seedAdminUser();
  }

  app.get("/api/health", (req, res) => res.status(200).json({ ok: true }));

  app.use("/api/auth", authRoutes);
  app.use("/api/students", studentRoutes);
  app.use("/api/attendance", attendanceRoutes);
  app.use("/api/payments", paymentRoutes);

  app.use((req, res) => res.status(404).json({ message: "Route not found" }));

  const PORT = Number(process.env.PORT || 5000);
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Backend running on http://localhost:${PORT}`);
  });
}

start();
