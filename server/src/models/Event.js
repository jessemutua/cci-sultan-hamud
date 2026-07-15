const mongoose = require('mongoose');

const EventSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, default: '' },
    date: { type: Date, required: true },
    endDate: { type: Date },
    location: { type: String, default: 'CCI Sultan Hamud, Mombasa Road' },
    imageUrl: { type: String, default: '' },
    imagePublicId: { type: String, default: '' },
    category: {
      type: String,
      enum: ['service', 'crusade', 'youth', 'conference', 'fellowship', 'other'],
      default: 'other',
    },
    published: { type: Boolean, default: true },
  },
  { timestamps: true }
);

EventSchema.index({ date: 1 });

module.exports = mongoose.model('Event', EventSchema);
