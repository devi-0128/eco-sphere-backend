const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },
    password: {
      type: String,
      required: true,
    },

    // ✅ NEW FIELD
    role: {
      type: String,
      enum: ["user", "admin"],   // only these values allowed
      default: "user",           // every new user is normal user
    }

  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);