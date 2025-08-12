// server/server.js
require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

// Import Mongoose models
const Crop = require('./models/Crop');
const Farmer = require('./models/Farmer');
const Buyer = require('./models/Buyers'); // CORRECTED: The file name is "Buyer.js"

const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;

// Middleware
app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect(MONGO_URI)
  .then(() => console.log('MongoDB connected successfully'))
  .catch(err => console.error('MongoDB connection error:', err));

/*
  =====================================
  API ENDPOINTS
  =====================================
*/

// GET all crops
app.get('/api/crops', async (req, res) => {
  try {
    const crops = await Crop.find();
    res.json(crops);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET all crops for a specific farmer
app.get('/api/crops/farmer/:farmerId', async (req, res) => {
  try {
    const crops = await Crop.find({ farmerId: req.params.farmerId });
    res.json(crops);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Add a new crop
app.post('/api/crops', async (req, res) => {
  const { name, brand, price, place, image, farmerId } = req.body;
  const newCrop = new Crop({ name, brand, price, place, image, farmerId });

  try {
    const savedCrop = await newCrop.save();
    res.status(201).json(savedCrop);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE a crop by ID
app.delete('/api/crops/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const deletedCrop = await Crop.findByIdAndDelete(id);

    if (!deletedCrop) {
      return res.status(404).json({ message: 'Crop not found' });
    }

    res.json({ message: 'Crop deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET a single farmer by a custom ID field
app.get('/api/farmers/:id', async (req, res) => {
  try {
    const farmer = await Farmer.findOne({ id: req.params.id });
    if (!farmer) {
      return res.status(404).json({ message: 'Farmer not found' });
    }
    res.json(farmer);
  } catch (err) {
    console.error("Error fetching farmer:", err);
    res.status(500).json({ message: 'Internal Server Error' });
  }
});

// API Endpoint to register a new farmer (not used in this logic, but kept for completeness)
app.post('/api/farmers/register', async (req, res) => {
  const { name, username, password, location, brand, contact, image } = req.body;

  try {
    const existingFarmer = await Farmer.findOne({ username });
    if (existingFarmer) {
      return res.status(409).json({ message: 'Username already taken' });
    }

    const lastFarmer = await Farmer.findOne().sort({ id: -1 });
    const newIdNumber = lastFarmer ? parseInt(lastFarmer.id.substring(1)) + 1 : 1;
    const newFarmerId = `f${newIdNumber}`;

    const newFarmer = new Farmer({
      id: newFarmerId,
      name,
      username,
      password,
      location,
      brand,
      contact,
      image
    });

    const savedFarmer = await newFarmer.save();
    res.status(201).json(savedFarmer);
  } catch (err) {
    console.error("Registration error:", err);
    res.status(400).json({ message: err.message });
  }
});

// NEW: API Endpoint for special farmer login
app.post('/api/farmers/login', async (req, res) => {
    const { username, password } = req.body;
    if (username === 'ravi' && password === 'ravi') {
        const farmer = await Farmer.findOne({ username: 'ravi' });
        if (farmer) {
            return res.json({ id: farmer.id, name: farmer.name, role: 'farmer' });
        }
    }
    res.status(401).json({ message: 'Invalid credentials' });
});

// NEW: API Endpoint to register a new buyer
app.post('/api/buyers/register', async (req, res) => {
  const { name, username, password, contact, address } = req.body;

  try {
    const existingBuyer = await Buyer.findOne({ username });
    if (existingBuyer) {
      return res.status(409).json({ message: 'Username already taken' });
    }

    const newBuyer = new Buyer({
      name,
      username,
      password,
      contact,
      address: address || '',
    });

    const savedBuyer = await newBuyer.save();
    res.status(201).json(savedBuyer);
  } catch (err) {
    console.error("Buyer registration error:", err);
    res.status(400).json({ message: err.message });
  }
});

// NEW: API Endpoint for buyer login
app.post('/api/buyers/login', async (req, res) => {
    const { username, password } = req.body;
    try {
        const buyer = await Buyer.findOne({ username, password });
        if (buyer) {
            return res.json({ id: buyer._id, name: buyer.name, role: 'buyer' });
        }
        res.status(401).json({ message: 'Invalid credentials' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});


// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});