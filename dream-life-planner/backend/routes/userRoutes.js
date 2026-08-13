// routes/userRoutes.js

const express = require("express");
const router = express.Router();
const {
  updateProfile,
  updatePhoto,
  changePassword,
  getWalletSummary,
} = require("../controllers/userController");
const { protect } = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");

router.use(protect); // every route below requires login

router.put("/profile", updateProfile);
router.put("/photo", upload.single("profilePhoto"), updatePhoto);
router.put("/password", changePassword);
router.get("/summary", getWalletSummary);

module.exports = router;
