const mongoose = require('mongoose');

const PhotoSchema = new mongoose.Schema(
  {
    url: { type: String, required: true },
    publicId: { type: String, required: true },
    caption: { type: String, default: '' },
    album: { type: String, default: 'General' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Photo', PhotoSchema);
