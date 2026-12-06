
const dotenv = require("dotenv");
dotenv.config();

const express = require("express");
const cors = require("cors");

const ConnectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const protect = require("./middleware/authMiddleware");
const leadRoutes = require("./routes/leadRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/leads", leadRoutes);

// Protected test route
app.get("/api/auth/profile", protect, (req, res) => {
  res.json({
    message: "Protected route accessed successfully",
    adminId: req.admin,
  });
});

// Health check route
app.get("/", (req, res) => {
  res.send("Client Lead Management API is running...");
});

// Start server after database connection
const startServer = async () => {
  try {
    await ConnectDB();

    const PORT = process.env.PORT || 5000;

    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error);
    process.exit(1);
  }
};

startServer();
