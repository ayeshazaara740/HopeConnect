const mongoose = require('mongoose');

const volunteerSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: String,
  city: String,
  skills: [String],
  availability: String,
  language: String,
  emergencyContact: String,
  resume: String,
  status: { type: String, default: 'pending' },
  hoursCompleted: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Volunteer', volunteerSchema);
