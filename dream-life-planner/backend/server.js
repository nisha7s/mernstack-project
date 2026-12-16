// server.js
// Entry point for the Dream Life Planner backend API

require("dotenv").config();
const express = require("express");
const cors = require("cors");
const path = require("path");
const connectDB = require("./config/db");

// Route handler
const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
const incomeRoutes = require("./routes/incomeRoutes");
const expenseRoutes = require("./routes/expenseRoutes");
const goalRoutes = require("./routes/goalRoutes");
const diaryRoutes = require("./routes/diaryRoutes");

const calendarRoutes = require("./routes/calendarRoutes");

// Connect to MongoDB
connectDB();

const app = express();

// ---------- Middleware ----------
app.use(cors()); // allow the frontend to call this API
app.use(express.json()); // parse JSON bodies
app.use(express.urlencoded({ extended: true }));

// Serve uploaded images (profile photos, diary images)
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// ---------- API Routes ----------
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/income", incomeRoutes);
app.use("/api/expense", expenseRoutes);
app.use("/api/goals", goalRoutes);
app.use("/api/diary", diaryRoutes);
app.use("/api/calendar", calendarRoutes);

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", message: "Dream Life Planner API is running 💖" });
});

// ---------- Error handling ----------
// 404 handler
app.use((req, res, next) => {
  res.status(404).json({ message: "Route not found." });
});

// Generic error handler (e.g. Multer file errors)
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({ message: err.message || "Something went wrong on the server." });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Dream Life Planner API running on http://localhost:${PORT}`);
});
