const express = require('express');
const Visit = require('../models/Visit');
const requireAdmin = require('../middleware/auth');

const router = express.Router();

// POST /api/visits - public, anyone can request a visit
router.post('/', async (req, res) => {
  try {
    const { name, phone, email, visitDate, guests, message } = req.body;
    if (!name || !phone || !visitDate) {
      return res.status(400).json({ message: 'Name, phone, and visit date are required' });
    }
    const visit = await Visit.create({ name, phone, email, visitDate, guests, message });
    res.status(201).json(visit);
  } catch (err) {
    res.status(500).json({ message: 'Failed to submit visit request', error: err.message });
  }
});

// GET /api/visits - admin only, see who wants to visit
router.get('/', requireAdmin, async (req, res) => {
  try {
    const visits = await Visit.find().sort({ visitDate: 1 });
    res.json(visits);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch visits', error: err.message });
  }
});

// PATCH /api/visits/:id - admin only, update status
router.patch('/:id', requireAdmin, async (req, res) => {
  try {
    const visit = await Visit.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true });
    if (!visit) return res.status(404).json({ message: 'Visit not found' });
    res.json(visit);
  } catch (err) {
    res.status(500).json({ message: 'Failed to update visit', error: err.message });
  }
});

// DELETE /api/visits/:id - admin only
router.delete('/:id', requireAdmin, async (req, res) => {
  try {
    const visit = await Visit.findById(req.params.id);
    if (!visit) return res.status(404).json({ message: 'Visit not found' });
    await visit.deleteOne();
    res.json({ message: 'Visit deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Failed to delete visit', error: err.message });
  }
});

module.exports = router;
