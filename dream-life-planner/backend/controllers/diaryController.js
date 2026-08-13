// controllers/diaryController.js

const Diary = require("../models/Diary");

// @desc    Get all diary entries for logged-in user
// @route   GET /api/diary
// @access  Private
const getDiaryEntries = async (req, res) => {
  try {
    const entries = await Diary.find({ user: req.user._id }).sort({ date: -1 });
    res.json(entries);
  } catch (error) {
    res.status(500).json({ message: "Could not fetch diary entries.", error: error.message });
  }
};

// @desc    Create a new diary entry (with optional images)
// @route   POST /api/diary
// @access  Private
const addDiaryEntry = async (req, res) => {
  try {
    const { title, content, mood, date } = req.body;

    if (!content) {
      return res.status(400).json({ message: "Diary content cannot be empty." });
    }

    const images = (req.files || []).map((file) => `/uploads/diary/${file.filename}`);

    const entry = await Diary.create({
      user: req.user._id,
      title,
      content,
      mood: mood || "happy",
      date: date || Date.now(),
      images,
    });

    res.status(201).json(entry);
  } catch (error) {
    res.status(500).json({ message: "Could not save diary entry.", error: error.message });
  }
};

// @desc    Update a diary entry
// @route   PUT /api/diary/:id
// @access  Private
const updateDiaryEntry = async (req, res) => {
  try {
    const entry = await Diary.findOne({ _id: req.params.id, user: req.user._id });
    if (!entry) return res.status(404).json({ message: "Diary entry not found." });

    const { title, content, mood, date } = req.body;
    if (title !== undefined) entry.title = title;
    if (content) entry.content = content;
    if (mood) entry.mood = mood;
    if (date) entry.date = date;

    if (req.files && req.files.length > 0) {
      const newImages = req.files.map((file) => `/uploads/diary/${file.filename}`);
      entry.images = [...entry.images, ...newImages];
    }

    await entry.save();
    res.json(entry);
  } catch (error) {
    res.status(500).json({ message: "Could not update diary entry.", error: error.message });
  }
};

// @desc    Delete a diary entry
// @route   DELETE /api/diary/:id
// @access  Private
const deleteDiaryEntry = async (req, res) => {
  try {
    const entry = await Diary.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!entry) return res.status(404).json({ message: "Diary entry not found." });
    res.json({ message: "Diary entry deleted." });
  } catch (error) {
    res.status(500).json({ message: "Could not delete diary entry.", error: error.message });
  }
};

module.exports = { getDiaryEntries, addDiaryEntry, updateDiaryEntry, deleteDiaryEntry };
