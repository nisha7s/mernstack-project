// routes/diaryRoutes.js

const express = require("express");
const router = express.Router();
const {
  getDiaryEntries,
  addDiaryEntry,
  updateDiaryEntry,
  deleteDiaryEntry,
} = require("../controllers/diaryController");
const { protect } = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");

router.use(protect);

router.route("/").get(getDiaryEntries).post(upload.array("images", 5), addDiaryEntry);
router.route("/:id").put(upload.array("images", 5), updateDiaryEntry).delete(deleteDiaryEntry);

module.exports = router;
