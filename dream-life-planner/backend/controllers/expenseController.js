// controllers/expenseController.js

const Expense = require("../models/Expense");

const VALID_CATEGORIES = ["Food", "Travel", "Shopping", "Education", "Medical", "Bills", "Other"];

// @desc    Get all expense entries for logged-in user
// @route   GET /api/expense
// @access  Private
const getExpenses = async (req, res) => {
  try {
    const expenses = await Expense.find({ user: req.user._id }).sort({ date: -1 });
    res.json(expenses);
  } catch (error) {
    res.status(500).json({ message: "Could not fetch expense entries.", error: error.message });
  }
};

// @desc    Add a new expense entry
// @route   POST /api/expense
// @access  Private
const addExpense = async (req, res) => {
  try {
    const { amount, category, date, description } = req.body;

    if (!amount || amount <= 0) {
      return res.status(400).json({ message: "A valid amount is required." });
    }
    if (category && !VALID_CATEGORIES.includes(category)) {
      return res.status(400).json({ message: "Invalid category." });
    }

    const expense = await Expense.create({
      user: req.user._id,
      amount,
      category: category || "Other",
      date: date || Date.now(),
      description,
    });

    res.status(201).json(expense);
  } catch (error) {
    res.status(500).json({ message: "Could not add expense.", error: error.message });
  }
};

// @desc    Update an expense entry
// @route   PUT /api/expense/:id
// @access  Private
const updateExpense = async (req, res) => {
  try {
    const expense = await Expense.findOne({ _id: req.params.id, user: req.user._id });
    if (!expense) return res.status(404).json({ message: "Expense entry not found." });

    const { amount, category, date, description } = req.body;
    if (amount !== undefined) expense.amount = amount;
    if (category) expense.category = category;
    if (date) expense.date = date;
    if (description !== undefined) expense.description = description;

    await expense.save();
    res.json(expense);
  } catch (error) {
    res.status(500).json({ message: "Could not update expense.", error: error.message });
  }
};

// @desc    Delete an expense entry
// @route   DELETE /api/expense/:id
// @access  Private
const deleteExpense = async (req, res) => {
  try {
    const expense = await Expense.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!expense) return res.status(404).json({ message: "Expense entry not found." });
    res.json({ message: "Expense entry deleted." });
  } catch (error) {
    res.status(500).json({ message: "Could not delete expense.", error: error.message });
  }
};

module.exports = { getExpenses, addExpense, updateExpense, deleteExpense };
