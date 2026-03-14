require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const morgan = require("morgan");

const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./config/swagger");

const userRoutes = require("./routes/userRoutes");
const { errorHandler } = require("./middleware/errorMiddleware");

const app = express();   // ✅ app created FIRST
const PORT = 5000;


// Security
app.use(helmet());

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100
});

app.use(limiter);


// Body parser
app.use(express.json());


// Logger
app.use(morgan("dev"));


// Routes
app.use("/api/v1/users", userRoutes);


// Swagger docs
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));


// Test route
app.get("/", (req, res) => {
  res.send("EcoSphere server is running!");
});


// Error middleware
app.use(errorHandler);


// MongoDB connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connected successfully!"))
  .catch(err => console.error("❌ MongoDB connection failed:", err));


// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});