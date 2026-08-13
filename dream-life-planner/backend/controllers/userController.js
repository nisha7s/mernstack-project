// controllers/userController.js

const User = require("../models/User");
const Income = require("../models/Income");
const Expense = require("../models/Expense");

// @desc    Update name / initial balance
// @route   PUT /api/users/profile
// @access  Private
const updateProfile = async (req, res) => {
  try {
    const { name, initialBalance } = req.body;
    const user = await User.findById(req.user._id);

    if (!user) return res.status(404).json({ message: "User not found." });

    if (name) user.name = name;
    if (initialBalance !== undefined) user.initialBalance = initialBalance;

    await user.save();
    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      profilePhoto: user.profilePhoto,
      initialBalance: user.initialBalance,
    });
  } catch (error) {
    res.status(500).json({ message: "Could not update profile.", error: error.message });
  }
};

// @desc    Upload / change profile photo
// @route   PUT /api/users/photo
// @access  Private
const updatePhoto = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: "No image file uploaded." });

    const user = await User.findById(req.user._id);
    user.profilePhoto = `/uploads/profile/${req.file.filename}`;
    await user.save();

    res.json({ profilePhoto: user.profilePhoto });
  } catch (error) {
    res.status(500).json({ message: "Could not upload photo.", error: error.message });
  }
};

// @desc    Change password
// @route   PUT /api/users/password
// @access  Private
const changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;

    if (!currentPassword || !newPassword) {
      return res.status(400).json({ message: "Current and new password are required." });
    }
    if (newPassword.length < 6) {
      return res.status(400).json({ message: "New password must be at least 6 characters." });
    }

    const user = await User.findById(req.user._id).select("+password");

    const isMatch = await user.matchPassword(currentPassword);
    if (!isMatch) {
      return res.status(401).json({ message: "Current password is incorrect." });
    }

    user.password = newPassword;
    await user.save();

    res.json({ message: "Password updated successfully." });
  } catch (error) {
    res.status(500).json({ message: "Could not change password.", error: error.message });
  }
};

// @desc    Get wallet / dashboard summary (balance, today income/expense, savings)
// @route   GET /api/users/summary
// @access  Private
const getWalletSummary = async (req, res) => {
  try {
    const userId = req.user._id;

    const [incomeAgg] = await Income.aggregate([
      { $match: { user: userId } },
      { $group: { _id: null, total: { $sum: "$amount" } } },
    ]);
    const [expenseAgg] = await Expense.aggregate([
      { $match: { user: userId } },
      { $group: { _id: null, total: { $sum: "$amount" } } },
    ]);

    const totalIncome = incomeAgg ? incomeAgg.total : 0;
    const totalExpense = expenseAgg ? expenseAgg.total : 0;
    const walletBalance = req.user.initialBalance + totalIncome - totalExpense;

    const startOfDay = new Date();
    startOfDay.setHours(0, 0, 0, 0);
    const endOfDay = new Date();
    endOfDay.setHours(23, 59, 59, 999);

    const [todayIncomeAgg] = await Income.aggregate([
      { $match: { user: userId, date: { $gte: startOfDay, $lte: endOfDay } } },
      { $group: { _id: null, total: { $sum: "$amount" } } },
    ]);
    const [todayExpenseAgg] = await Expense.aggregate([
      { $match: { user: userId, date: { $gte: startOfDay, $lte: endOfDay } } },
      { $group: { _id: null, total: { $sum: "$amount" } } },
    ]);

    const todayIncome = todayIncomeAgg ? todayIncomeAgg.total : 0;
    const todayExpense = todayExpenseAgg ? todayExpenseAgg.total : 0;

    res.json({
      walletBalance,
      totalIncome,
      totalExpense,
      todayIncome,
      todayExpense,
      savings: walletBalance, // savings mirrors current wallet balance
    });
  } catch (error) {
    res.status(500).json({ message: "Could not load wallet summary.", error: error.message });
  }
};

module.exports = { updateProfile, updatePhoto, changePassword, getWalletSummary };
