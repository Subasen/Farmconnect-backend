// server/models/Farmer.js
const mongoose = require('mongoose');

const farmerSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true }, // <--- THIS LINE IS CRITICAL
  name: { type: String, required: true },
  location: { type: String, required: true },
  password:{ type: String, required: true},
  username:{ type: String, required: true},
  contact: { type: String, required: true },
  about: { type: String, required: false },
  delivery: { type: String, required: false },
  image: { type: String, required: true }, // URL of the farmer's profile image
  whatsapp: { type: String, required: false },
});

module.exports = mongoose.model('Farmer', farmerSchema);