// controllers/calendarController.js

const CalendarEvent = require("../models/CalendarEvent");

// @desc    Get all calendar events for logged-in user
// @route   GET /api/calendar
// @access  Private
const getEvents = async (req, res) => {
  try {
    const events = await CalendarEvent.find({ user: req.user._id }).sort({ date: 1 });
    res.json(events);
  } catch (error) {
    res.status(500).json({ message: "Could not fetch events.", error: error.message });
  }
};

// @desc    Add a new calendar event
// @route   POST /api/calendar
// @access  Private
const addEvent = async (req, res) => {
  try {
    const { title, type, date, notes } = req.body;

    if (!title || !date) {
      return res.status(400).json({ message: "Title and date are required." });
    }

    const event = await CalendarEvent.create({
      user: req.user._id,
      title,
      type: type || "Reminder",
      date,
      notes,
    });

    res.status(201).json(event);
  } catch (error) {
    res.status(500).json({ message: "Could not add event.", error: error.message });
  }
};

// @desc    Update a calendar event
// @route   PUT /api/calendar/:id
// @access  Private
const updateEvent = async (req, res) => {
  try {
    const event = await CalendarEvent.findOne({ _id: req.params.id, user: req.user._id });
    if (!event) return res.status(404).json({ message: "Event not found." });

    const { title, type, date, notes } = req.body;
    if (title) event.title = title;
    if (type) event.type = type;
    if (date) event.date = date;
    if (notes !== undefined) event.notes = notes;

    await event.save();
    res.json(event);
  } catch (error) {
    res.status(500).json({ message: "Could not update event.", error: error.message });
  }
};

// @desc    Delete a calendar event
// @route   DELETE /api/calendar/:id
// @access  Private
const deleteEvent = async (req, res) => {
  try {
    const event = await CalendarEvent.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!event) return res.status(404).json({ message: "Event not found." });
    res.json({ message: "Event deleted." });
  } catch (error) {
    res.status(500).json({ message: "Could not delete event.", error: error.message });
  }
};

module.exports = { getEvents, addEvent, updateEvent, deleteEvent };
