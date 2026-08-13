// controllers/goalController.js

const Goal = require("../models/Goal");

// @desc    Get all goals for logged-in user (optionally filter by ?type=short|long)
// @route   GET /api/goals
// @access  Private
const getGoals = async (req, res) => {
  try {
    const filter = { user: req.user._id };
    if (req.query.type) filter.type = req.query.type;

    const goals = await Goal.find(filter).sort({ createdAt: -1 });
    res.json(goals);
  } catch (error) {
    res.status(500).json({ message: "Could not fetch goals.", error: error.message });
  }
};

// @desc    Create a new goal
// @route   POST /api/goals
// @access  Private
const addGoal = async (req, res) => {
  try {
    const { title, type, targetDate, checklist } = req.body;

    if (!title || !type) {
      return res.status(400).json({ message: "Goal name and type are required." });
    }

    const goal = await Goal.create({
      user: req.user._id,
      title,
      type,
      targetDate,
      checklist: Array.isArray(checklist)
        ? checklist.map((text) => (typeof text === "string" ? { text } : text))
        : [],
    });

    res.status(201).json(goal);
  } catch (error) {
    res.status(500).json({ message: "Could not create goal.", error: error.message });
  }
};

// @desc    Update goal details (title, targetDate, type, whole checklist)
// @route   PUT /api/goals/:id
// @access  Private
const updateGoal = async (req, res) => {
  try {
    const goal = await Goal.findOne({ _id: req.params.id, user: req.user._id });
    if (!goal) return res.status(404).json({ message: "Goal not found." });

    const { title, type, targetDate, checklist } = req.body;
    if (title) goal.title = title;
    if (type) goal.type = type;
    if (targetDate !== undefined) goal.targetDate = targetDate;
    if (Array.isArray(checklist)) goal.checklist = checklist;

    await goal.save();
    res.json(goal);
  } catch (error) {
    res.status(500).json({ message: "Could not update goal.", error: error.message });
  }
};

// @desc    Toggle a single checklist item's completed state
// @route   PATCH /api/goals/:id/checklist/:itemId
// @access  Private
const toggleChecklistItem = async (req, res) => {
  try {
    const goal = await Goal.findOne({ _id: req.params.id, user: req.user._id });
    if (!goal) return res.status(404).json({ message: "Goal not found." });

    const item = goal.checklist.id(req.params.itemId);
    if (!item) return res.status(404).json({ message: "Checklist item not found." });

    item.completed = !item.completed;
    await goal.save(); // progress auto-recalculates in the pre-save hook

    res.json(goal);
  } catch (error) {
    res.status(500).json({ message: "Could not update checklist item.", error: error.message });
  }
};

// @desc    Add a checklist item to an existing goal
// @route   POST /api/goals/:id/checklist
// @access  Private
const addChecklistItem = async (req, res) => {
  try {
    const goal = await Goal.findOne({ _id: req.params.id, user: req.user._id });
    if (!goal) return res.status(404).json({ message: "Goal not found." });

    const { text } = req.body;
    if (!text) return res.status(400).json({ message: "Checklist item text is required." });

    goal.checklist.push({ text });
    await goal.save();

    res.status(201).json(goal);
  } catch (error) {
    res.status(500).json({ message: "Could not add checklist item.", error: error.message });
  }
};

// @desc    Delete a goal
// @route   DELETE /api/goals/:id
// @access  Private
const deleteGoal = async (req, res) => {
  try {
    const goal = await Goal.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!goal) return res.status(404).json({ message: "Goal not found." });
    res.json({ message: "Goal deleted." });
  } catch (error) {
    res.status(500).json({ message: "Could not delete goal.", error: error.message });
  }
};

module.exports = {
  getGoals,
  addGoal,
  updateGoal,
  toggleChecklistItem,
  addChecklistItem,
  deleteGoal,
};
