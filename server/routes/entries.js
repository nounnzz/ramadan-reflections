// server/routes/entries.js
const express = require('express');
const router = express.Router();
const Entry = require('../models/Entry');

// GET all entries
router.get('/', async (req, res) => {
  try {
    const entries = await Entry.find().sort({ day: 1 });
    res.json(entries);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET single entry by day
router.get('/:day', async (req, res) => {
  try {
    const entry = await Entry.findOne({ day: req.params.day });
    if (!entry) {
      return res.status(404).json({ message: 'Entry not found' });
    }
    res.json(entry);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST create new entry
router.post('/', async (req, res) => {
  const entry = new Entry({
    day: req.body.day,
    reflection: req.body.reflection,
    gratitude: req.body.gratitude,
    mood: req.body.mood,
    imageUrl: req.body.imageUrl  // ← ADD THIS LINE!
  });

  try {
    const newEntry = await entry.save();
    res.status(201).json(newEntry);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// PUT update entry
router.put('/:id', async (req, res) => {
  try {
    const entry = await Entry.findById(req.params.id);
    if (!entry) {
      return res.status(404).json({ message: 'Entry not found' });
    }

    if (req.body.reflection) entry.reflection = req.body.reflection;
    if (req.body.gratitude) entry.gratitude = req.body.gratitude;
    if (req.body.mood) entry.mood = req.body.mood;
    if (req.body.imageUrl) entry.imageUrl = req.body.imageUrl;

    const updatedEntry = await entry.save();
    res.json(updatedEntry);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// DELETE entry
router.delete('/:id', async (req, res) => {
  try {
    const entry = await Entry.findById(req.params.id);
    if (!entry) {
      return res.status(404).json({ message: 'Entry not found' });
    }
    await entry.deleteOne();
    res.json({ message: 'Entry deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;