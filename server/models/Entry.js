// server/models/Entry.js
const mongoose = require('mongoose');

const entrySchema = new mongoose.Schema({
  day: {
    type: Number,
    required: true,
    min: 1,
    max: 30
  },
  date: {
    type: Date,
    default: Date.now
  },
  reflection: {
    type: String,
    required: true,
    maxlength: 1000
  },
  gratitude: {
    type: String,
    maxlength: 500
  },
  mood: {
    type: String,
    enum: ['grateful', 'peaceful', 'joyful', 'reflective', 'hopeful'],
    default: 'peaceful'
  },
  imageUrl: {
    type: String
  },
  imagePrompt: {
    type: String
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Entry', entrySchema);