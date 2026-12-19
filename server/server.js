const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");
const stopLossMonitor = require("./services/stopLossMonitor");

// Routes
const authRoutes = require("./routes/authRoutes");
const orderRoutes = require("./routes/orderRoutes");
const stockRoutes = require("./routes/stockRoutes");
const holdingRoutes = require("./routes/holdingRoutes");
const userRoutes = require("./routes/userRoutes");

const app = express();



connectDB();



const allowedOrigins = process.env.CLIENT_URL
  ? process.env.CLIENT_URL.split(",").map((u) => u.trim().replace(/\/$/, ""))
  : null;

app.use(
  cors(
    allowedOrigins
      ? { origin: allowedOrigins }
      : undefined
  )
);

app.use(express.json());



app.use("/api/auth", authRoutes);

app.use("/api/orders", orderRoutes);

app.use("/api/stocks", stockRoutes);

app.use("/api/holdings", holdingRoutes);

app.use("/api/user", userRoutes);

app.get("/", (req, res) => {
  res.json({
    message: "Stock trading API is running",
  });
});




const PORT = process.env.PORT || 8000;

app.listen(PORT, () => {
  console.log(`Server running on Port ${PORT}`);


  stopLossMonitor.start();
});