const Contact = require('../models/Contact');

async function createContact(req, res) {
  try {
    const contact = new Contact(req.body);
    await contact.save();
    res.status(201).json({ message: 'Message received', contact });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}

module.exports = { createContact };
