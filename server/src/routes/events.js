const express = require('express');
const Event = require('../models/Event');
const Rsvp = require('../models/Rsvp');
const requireAdmin = require('../middleware/auth');
const upload = require('../middleware/upload');
const cloudinary = require('../config/cloudinary');

const router = express.Router();

// GET /api/events - public, upcoming + past, sorted by date
router.get('/', async (req, res) => {
  try {
    const { upcomingOnly } = req.query;
    const filter = { published: true };
    if (upcomingOnly === 'true') {
      filter.date = { $gte: new Date() };
    }
    const events = await Event.find(filter).sort({ date: upcomingOnly === 'true' ? 1 : -1 });
    res.json(events);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch events', error: err.message });
  }
});

// GET /api/events/:id
router.get('/:id', async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ message: 'Event not found' });
    res.json(event);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch event', error: err.message });
  }
});

// POST /api/events - admin only, optional image upload
router.post('/', requireAdmin, upload.single('image'), async (req, res) => {
  try {
    const { title, description, date, endDate, location, category, published } = req.body;

    const event = new Event({
      title,
      description,
      date,
      endDate: endDate || undefined,
      location,
      category,
      published: published !== undefined ? published === 'true' : true,
      imageUrl: req.file ? req.file.path : '',
      imagePublicId: req.file ? req.file.filename : '',
    });

    await event.save();
    res.status(201).json(event);
  } catch (err) {
    res.status(500).json({ message: 'Failed to create event', error: err.message });
  }
});

// PUT /api/events/:id - admin only, optional new image replaces old one
router.put('/:id', requireAdmin, upload.single('image'), async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ message: 'Event not found' });

    const { title, description, date, endDate, location, category, published } = req.body;

    if (title !== undefined) event.title = title;
    if (description !== undefined) event.description = description;
    if (date !== undefined) event.date = date;
    if (endDate !== undefined) event.endDate = endDate;
    if (location !== undefined) event.location = location;
    if (category !== undefined) event.category = category;
    if (published !== undefined) event.published = published === 'true' || published === true;

    if (req.file) {
      if (event.imagePublicId) {
        await cloudinary.uploader.destroy(event.imagePublicId).catch(() => {});
      }
      event.imageUrl = req.file.path;
      event.imagePublicId = req.file.filename;
    }

    await event.save();
    res.json(event);
  } catch (err) {
    res.status(500).json({ message: 'Failed to update event', error: err.message });
  }
});

// DELETE /api/events/:id - admin only
router.delete('/:id', requireAdmin, async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ message: 'Event not found' });

    if (event.imagePublicId) {
      await cloudinary.uploader.destroy(event.imagePublicId).catch(() => {});
    }
    await event.deleteOne();
    res.json({ message: 'Event deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Failed to delete event', error: err.message });
  }
});

// POST /api/events/:id/rsvp - public, reserve a seat for an event
router.post('/:id/rsvp', async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ message: 'Event not found' });

    const { name, phone, email, seats } = req.body;
    if (!name || !phone) {
      return res.status(400).json({ message: 'Name and phone are required' });
    }

    const rsvp = await Rsvp.create({ event: event._id, name, phone, email, seats: seats || 1 });
    res.status(201).json(rsvp);
  } catch (err) {
    res.status(500).json({ message: 'Failed to reserve a seat', error: err.message });
  }
});

// GET /api/events/:id/rsvps - admin only, see who's reserved a seat
router.get('/:id/rsvps', requireAdmin, async (req, res) => {
  try {
    const rsvps = await Rsvp.find({ event: req.params.id }).sort({ createdAt: -1 });
    const totalSeats = rsvps.reduce((sum, r) => sum + r.seats, 0);
    res.json({ rsvps, totalSeats });
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch RSVPs', error: err.message });
  }
});

module.exports = router;
