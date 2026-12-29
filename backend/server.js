import "dotenv/config";
import express from "express";
import cors from "cors";
import path from "node:path";
import cookieParser from "cookie-parser";
import { logger } from "./src/middleware/logger.js";
import { notFound } from "./src/middleware/notFound.js";
import { errorHandler } from "./src/middleware/errorHandler.js";
import { initDb } from "./src/config/initDb.js";
import authRoutes from "./src/routes/authRoutes.js";
import complaintRoutes from "./src/routes/complaintRoutes.js";
import hostellerRoutes from "./src/routes/hostellerRoutes.js";
import { protect } from "./src/middleware/authMiddleware.js";
import { UPLOAD_ROOT } from "./src/config/paths.js";
import profileRoutes from "./src/routes/profileRoutes.js";
import feedbackRoutes from "./src/routes/feedbackRoutes.js";
const app = express();
const PORT = process.env.PORT || 8000;

app.use(cors({ origin: process.env.CLIENT_URL, credentials: true }));
app.use(express.json());
app.use(cookieParser());
app.use(logger);
app.use(
  "/uploads/avatars",
  express.static(path.join(UPLOAD_ROOT, "avatars"), { maxAge: "7d" })
);

app.get("/", (req, res) => {
  res.send("backend says hello");
});

app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    message: "Server is healthy",
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/complaints", protect, complaintRoutes);
app.use("/api/hostellers", protect, hostellerRoutes);
app.use("/api/profile", protect, profileRoutes);
app.use("/api/complaints", protect, feedbackRoutes);
app.get("/api/about", (req, res) => {
  res.json({
    project: "hostel complaint and maintenance",
    version: "v1.0.0",
  });
});

app.use(notFound);
app.use(errorHandler);

async function start() {
  try {
    await initDb();
    app.listen(PORT, () => {
      console.log(`Server running on ${PORT}`);
    });
  } catch (error) {
    console.error("Could not start the server", error.message);
  }
}
start();