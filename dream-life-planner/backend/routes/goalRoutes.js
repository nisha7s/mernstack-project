// routes/goalRoutes.js

const express = require("express");
const router = express.Router();
const {
  getGoals,
  addGoal,
  updateGoal,
  toggleChecklistItem,
  addChecklistItem,
  deleteGoal,
} = require("../controllers/goalController");
const { protect } = require("../middleware/authMiddleware");

router.use(protect);

router.route("/").get(getGoals).post(addGoal);
router.route("/:id").put(updateGoal).delete(deleteGoal);
router.post("/:id/checklist", addChecklistItem);
router.patch("/:id/checklist/:itemId", toggleChecklistItem);

module.exports = router;
