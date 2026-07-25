const Volunteer = require('../models/Volunteer');

async function createVolunteer(req, res) {
  try {
    const volunteer = new Volunteer(req.body);
    await volunteer.save();
    res.status(201).json({ message: 'Volunteer registration successful', volunteer });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}

async function getVolunteers(req, res) {
  try {
    const volunteers = await Volunteer.find().sort({ createdAt: -1 });
    res.json(volunteers);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

module.exports = { createVolunteer, getVolunteers };
