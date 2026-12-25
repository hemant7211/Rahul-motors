const dns = require("node:dns");
dns.setServers(["8.8.8.8"]);

const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const usedCarRoutes = require("./routes/usedcarroutes");
const orderRoutes = require("./routes/orderroutes");
const adminRoutes = require('./routes/adminRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/used-cars", usedCarRoutes);
app.use("/api/orders", orderRoutes);
app.use('/api/admin', adminRoutes);

// Test route
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Rahul Motors backend is running!",
  });
});

// Global JSON Error Handler
app.use((err, req, res, next) => {
  console.error("Backend Error:", err);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
});

// Start server after database connection
const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
  });
};

startServer();
