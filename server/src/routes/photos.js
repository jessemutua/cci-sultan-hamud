const express = require('express');
const Photo = require('../models/Photo');
const requireAdmin = require('../middleware/auth');
const upload = require('../middleware/upload');
const cloudinary = require('../config/cloudinary');

const router = express.Router();

// GET /api/photos - public, optionally filter by album
router.get('/', async (req, res) => {
  try {
    const { album } = req.query;
    const filter = album ? { album } : {};
    const photos = await Photo.find(filter).sort({ createdAt: -1 });
    res.json(photos);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch photos', error: err.message });
  }
});

// POST /api/photos - admin only, supports multiple images at once (up to 20)
router.post('/', requireAdmin, upload.array('images', 20), async (req, res) => {
  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ message: 'No images uploaded' });
    }

    const { caption, album } = req.body;

    const photos = await Photo.insertMany(
      req.files.map((file) => ({
        url: file.path,
        publicId: file.filename,
        caption: caption || '',
        album: album || 'General',
      }))
    );

    res.status(201).json(photos);
  } catch (err) {
    res.status(500).json({ message: 'Failed to upload photos', error: err.message });
  }
});

// DELETE /api/photos/:id - admin only
router.delete('/:id', requireAdmin, async (req, res) => {
  try {
    const photo = await Photo.findById(req.params.id);
    if (!photo) return res.status(404).json({ message: 'Photo not found' });

    await cloudinary.uploader.destroy(photo.publicId).catch(() => {});
    await photo.deleteOne();
    res.json({ message: 'Photo deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Failed to delete photo', error: err.message });
  }
});

module.exports = router;
