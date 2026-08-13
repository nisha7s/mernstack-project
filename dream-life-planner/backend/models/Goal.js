// models/Goal.js
// A goal can be "short" or "long" term, and has a checklist whose
// completion percentage automatically drives the progress bar.

const mongoose = require("mongoose");

const checklistItemSchema = new mongoose.Schema(
  {
    text: { type: String, required: true, trim: true },
    completed: { type: Boolean, default: false },
  },
  { _id: true }
);

const goalSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    title: {
      type: String,
      required: [true, "Goal name is required"],
      trim: true,
    },
    type: {
      type: String,
      enum: ["short", "long"],
      required: true,
    },
    targetDate: {
      type: Date,
    },
    checklist: [checklistItemSchema],
    // progress is stored but always recalculated from the checklist
    progress: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },
  },
  { timestamps: true }
);

// Recalculate progress automatically whenever the goal is saved
goalSchema.pre("save", function (next) {
  if (!this.checklist || this.checklist.length === 0) {
    this.progress = 0;
  } else {
    const done = this.checklist.filter((item) => item.completed).length;
    this.progress = Math.round((done / this.checklist.length) * 100);
  }
  next();
});

module.exports = mongoose.model("Goal", goalSchema);
