const multer = require('multer');
const { CloudinaryStorage } = require('multer-storage-cloudinary');
const cloudinary = require('../config/cloudinary');

// Images are organized in Cloudinary under a single folder so they're easy
// to find/manage from the Cloudinary dashboard too, not just the site.
const storage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder: 'cci-sultan-hamud',
    allowed_formats: ['jpg', 'jpeg', 'png', 'webp'],
    transformation: [{ width: 1600, crop: 'limit', quality: 'auto' }],
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 8 * 1024 * 1024 }, // 8MB per image
});

module.exports = upload;
