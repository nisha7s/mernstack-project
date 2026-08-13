// controllers/incomeController.js

const Income = require("../models/Income");

// @desc    Get all income entries for logged-in user
// @route   GET /api/income
// @access  Private
const getIncomes = async (req, res) => {
  try {
    const incomes = await Income.find({ user: req.user._id }).sort({ date: -1 });
    res.json(incomes);
  } catch (error) {
    res.status(500).json({ message: "Could not fetch income entries.", error: error.message });
  }
};

// @desc    Add a new income entry
// @route   POST /api/income
// @access  Private
const addIncome = async (req, res) => {
  try {
    const { amount, category, date, description } = req.body;

    if (!amount || amount <= 0) {
      return res.status(400).json({ message: "A valid amount is required." });
    }

    const income = await Income.create({
      user: req.user._id,
      amount,
      category: category || "Other",
      date: date || Date.now(),
      description,
    });

    res.status(201).json(income);
  } catch (error) {
    res.status(500).json({ message: "Could not add income.", error: error.message });
  }
};

// @desc    Update an income entry
// @route   PUT /api/income/:id
// @access  Private
const updateIncome = async (req, res) => {
  try {
    const income = await Income.findOne({ _id: req.params.id, user: req.user._id });
    if (!income) return res.status(404).json({ message: "Income entry not found." });

    const { amount, category, date, description } = req.body;
    if (amount !== undefined) income.amount = amount;
    if (category) income.category = category;
    if (date) income.date = date;
    if (description !== undefined) income.description = description;

    await income.save();
    res.json(income);
  } catch (error) {
    res.status(500).json({ message: "Could not update income.", error: error.message });
  }
};

// @desc    Delete an income entry
// @route   DELETE /api/income/:id
// @access  Private
const deleteIncome = async (req, res) => {
  try {
    const income = await Income.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!income) return res.status(404).json({ message: "Income entry not found." });
    res.json({ message: "Income entry deleted." });
  } catch (error) {
    res.status(500).json({ message: "Could not delete income.", error: error.message });
  }
};

module.exports = { getIncomes, addIncome, updateIncome, deleteIncome };
