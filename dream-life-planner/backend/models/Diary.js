// models/Diary.js

const mongoose = require("mongoose");

const diarySchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    title: {
      type: String,
      trim: true,
      default: "",
    },
    content: {
      type: String,
      required: [true, "Diary content is required"],
    },
    mood: {
      type: String,
      enum: ["happy", "sad", "excited", "calm", "angry", "grateful", "tired", "loved"],
      default: "happy",
    },
    images: [
      {
        type: String, // relative path to uploaded image
      },
    ],
    date: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Diary", diarySchema);
