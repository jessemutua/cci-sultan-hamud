const mongoose = require('mongoose');

const VisitSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    email: { type: String, trim: true },
    visitDate: { type: Date, required: true },
    guests: { type: Number, default: 1 },
    message: { type: String, default: '' },
    status: { type: String, enum: ['new', 'contacted', 'visited'], default: 'new' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Visit', VisitSchema);
