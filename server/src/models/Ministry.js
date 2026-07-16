const mongoose = require('mongoose');

const MinistrySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    description: { type: String, default: '' },
    leaderName: { type: String, default: '' },
    leaderRole: { type: String, default: 'Ministry Lead' },
    imageUrl: { type: String, default: '' },
    imagePublicId: { type: String, default: '' },
    order: { type: Number, default: 0 },
    published: { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Ministry', MinistrySchema);
