const mongoose = require('mongoose');

const donationSchema = new mongoose.Schema({
  donorName: String,
  donorEmail: String,
  campaignId: { type: mongoose.Schema.Types.ObjectId, ref: 'Campaign' },
  amount: { type: Number, required: true },
  currency: { type: String, default: 'INR' },
  frequency: { type: String, default: 'one-time' },
  anonymous: { type: Boolean, default: false },
  dedicated: String,
  paymentStatus: { type: String, default: 'completed' },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Donation', donationSchema);
