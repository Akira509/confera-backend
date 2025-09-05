const express = require("express");
const cors = require("cors");
require("dotenv").config();

const userRoutes = require("./routes/userRoutes");
const roomRoutes = require("./routes/roomRoutes");

const app = express();

// Middleware
app.use(cors({
  origin: [
    'http://localhost:3000',
    'http://10.240.88.60:3000',
    "https://confera-frontend.vercel.app"  
  ],
  credentials: true
}));
app.use(express.json());

// Routes
app.use("/api", userRoutes);
app.use("/api/rooms", roomRoutes);

// Health check endpoint
app.get("/health", (req, res) => {
  res.json({ status: "OK", message: "Server is running" });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: "Something went wrong!" });
});

// 404 handler
app.use("*", (req, res) => {
  res.status(404).json({ message: "Route not found" });
});

module.exports = app;
