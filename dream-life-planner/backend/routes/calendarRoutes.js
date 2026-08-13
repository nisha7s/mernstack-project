// routes/calendarRoutes.js

const express = require("express");
const router = express.Router();
const { getEvents, addEvent, updateEvent, deleteEvent } = require("../controllers/calendarController");
const { protect } = require("../middleware/authMiddleware");

router.use(protect);

router.route("/").get(getEvents).post(addEvent);
router.route("/:id").put(updateEvent).delete(deleteEvent);

module.exports = router;
