// server/seedDatabase.js
require('dotenv').config();
const mongoose = require('mongoose');
const Farmer = require('./models/Farmer');

// Use require() to import the JSON file directly
const farmers = require('../farm/src/data/farmers.json'); 

const MONGO_URI = process.env.MONGO_URI;

const seedDatabase = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('MongoDB connected successfully for seeding.');
    await Farmer.deleteMany({});
    console.log('Existing farmers cleared.');
    await Farmer.insertMany(farmers);
    console.log('Farmers data inserted successfully!');
  } catch (err) {
    console.error('Error seeding the database:', err);
  } finally {
    mongoose.connection.close();
    console.log('MongoDB connection closed.');
  }
};

seedDatabase();