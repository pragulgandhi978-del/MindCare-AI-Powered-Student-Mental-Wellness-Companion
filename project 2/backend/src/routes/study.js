const express = require('express');
const Study = require('../models/Study');
const auth = require('../middleware/auth');
const router = express.Router();

// Get user's study plans
router.get('/', auth, async (req, res) => {
  try {
    const studies = await Study.find({ user: req.user.id }).sort({ date: 1 });
    res.json(studies);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Add study plan
router.post('/', auth, async (req, res) => {
  try {
    const { title, description, subject, date, duration } = req.body;
    const newStudy = new Study({ user: req.user.id, title, description, subject, date, duration });
    await newStudy.save();
    res.status(201).json(newStudy);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Update study plan
router.put('/:id', auth, async (req, res) => {
  try {
    const study = await Study.findById(req.params.id);
    if (!study || study.user.toString() !== req.user.id) {
      return res.status(404).json({ error: 'Study plan not found' });
    }
    Object.assign(study, req.body);
    await study.save();
    res.json(study);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;