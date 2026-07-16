const express = require('express');
const Ministry = require('../models/Ministry');
const requireAdmin = require('../middleware/auth');
const upload = require('../middleware/upload');
const cloudinary = require('../config/cloudinary');

const router = express.Router();

// GET /api/ministries - public
router.get('/', async (req, res) => {
  try {
    const ministries = await Ministry.find({ published: true }).sort({ order: 1, name: 1 });
    res.json(ministries);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch ministries', error: err.message });
  }
});

// GET /api/ministries/:id
router.get('/:id', async (req, res) => {
  try {
    const ministry = await Ministry.findById(req.params.id);
    if (!ministry) return res.status(404).json({ message: 'Ministry not found' });
    res.json(ministry);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch ministry', error: err.message });
  }
});

// POST /api/ministries - admin only
router.post('/', requireAdmin, upload.single('image'), async (req, res) => {
  try {
    const { name, description, leaderName, leaderRole, order, published } = req.body;

    const ministry = new Ministry({
      name,
      description,
      leaderName,
      leaderRole,
      order: order || 0,
      published: published !== undefined ? published === 'true' : true,
      imageUrl: req.file ? req.file.path : '',
      imagePublicId: req.file ? req.file.filename : '',
    });

    await ministry.save();
    res.status(201).json(ministry);
  } catch (err) {
    res.status(500).json({ message: 'Failed to create ministry', error: err.message });
  }
});

// PUT /api/ministries/:id - admin only
router.put('/:id', requireAdmin, upload.single('image'), async (req, res) => {
  try {
    const ministry = await Ministry.findById(req.params.id);
    if (!ministry) return res.status(404).json({ message: 'Ministry not found' });

    const { name, description, leaderName, leaderRole, order, published } = req.body;

    if (name !== undefined) ministry.name = name;
    if (description !== undefined) ministry.description = description;
    if (leaderName !== undefined) ministry.leaderName = leaderName;
    if (leaderRole !== undefined) ministry.leaderRole = leaderRole;
    if (order !== undefined) ministry.order = order;
    if (published !== undefined) ministry.published = published === 'true' || published === true;

    if (req.file) {
      if (ministry.imagePublicId) {
        await cloudinary.uploader.destroy(ministry.imagePublicId).catch(() => {});
      }
      ministry.imageUrl = req.file.path;
      ministry.imagePublicId = req.file.filename;
    }

    await ministry.save();
    res.json(ministry);
  } catch (err) {
    res.status(500).json({ message: 'Failed to update ministry', error: err.message });
  }
});

// DELETE /api/ministries/:id - admin only
router.delete('/:id', requireAdmin, async (req, res) => {
  try {
    const ministry = await Ministry.findById(req.params.id);
    if (!ministry) return res.status(404).json({ message: 'Ministry not found' });

    if (ministry.imagePublicId) {
      await cloudinary.uploader.destroy(ministry.imagePublicId).catch(() => {});
    }
    await ministry.deleteOne();
    res.json({ message: 'Ministry deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Failed to delete ministry', error: err.message });
  }
});

module.exports = router;
