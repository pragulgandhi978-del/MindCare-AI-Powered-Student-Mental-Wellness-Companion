const mongoose = require('mongoose');

const moodSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  mood: { type: String, required: true }, // e.g., happy, sad, anxious
  intensity: { type: Number, min: 1, max: 10, required: true },
  journal: { type: String },
  date: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Mood', moodSchema);