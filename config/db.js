const mongoose = require('mongoose');

async function connectToDb() {
  const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/hopeconnect';

  try {
    await mongoose.connect(mongoUri, {
      serverSelectionTimeoutMS: 2500,
      family: 4
    });
    console.log('MongoDB connected successfully');
  } catch (error) {
    console.warn('MongoDB unavailable, running in fallback mode:', error.message);
    mongoose.connection.readyState = 0;
  }
}

module.exports = connectToDb;
