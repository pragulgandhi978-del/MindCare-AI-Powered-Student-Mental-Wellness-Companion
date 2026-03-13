const mongoose = require('mongoose');

const studySchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true },
  description: { type: String },
  subject: { type: String },
  date: { type: Date, required: true },
  duration: { type: Number }, // in minutes
  completed: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Study', studySchema);