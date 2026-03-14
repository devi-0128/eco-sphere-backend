const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI); // no old options
    console.log("MongoDB connected ✅");
  } catch (err) {
    console.error("MongoDB connection failed ❌", err.message);
    console.log("Retrying in 5 seconds...");
    setTimeout(connectDB, 5000); // retry
  }
};

module.exports = connectDB;