const express = require('express');
const Mood = require('../models/Mood');
const auth = require('../middleware/auth');
const router = express.Router();

// Get user's moods
router.get('/', auth, async (req, res) => {
  try {
    const moods = await Mood.find({ user: req.user.id }).sort({ date: -1 });
    res.json(moods);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Add mood
router.post('/', auth, async (req, res) => {
  try {
    const { mood, intensity, journal } = req.body;
    const newMood = new Mood({ user: req.user.id, mood, intensity, journal });
    await newMood.save();
    res.status(201).json(newMood);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;