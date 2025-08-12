// server/models/Crop.js
const mongoose = require('mongoose');

const cropSchema = new mongoose.Schema({
  name: { type: String, required: true },
  brand: { type: String, required: true },
  price: { type: Number, required: true },
  place: { type: String, required: true },
  image: { type: String, required: true }, // URL of the image
  farmerId: { type: String, required: true }, // Assuming each crop is linked to a farmer
});

module.exports = mongoose.model('Crop', cropSchema);