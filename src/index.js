require("dotenv").config();
require("reflect-metadata");

const express = require("express");
const cors = require("cors");
const { AppDataSource } = require("./data-source");

const cartRoutes = require("./routes/cartRoutes");
const userRoutes = require("./routes/userRoutes");
const productRoutes = require("./routes/productRoutes");

const app = express();
app.use(cors()); // Allow frontend (localhost:5173) to call backend
app.use(express.json());

// Routes
app.use("/api/users", userRoutes);
app.use("/api/products", productRoutes);
app.use("/api/cart", cartRoutes);

// Health check
app.get("/", (req, res) => res.json({ message: "Cart API is running" }));

const PORT = process.env.PORT || 3000;

AppDataSource.initialize()
  .then(() => {
    console.log("Database connected and tables synced.");
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch((err) => {
    console.error("Database connection failed:", err);
    process.exit(1);
  });
