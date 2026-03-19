const mongoose = require('mongoose');

const petSchema = new mongoose.Schema({
  name: String,
  species: String,
  breed: String,
  age: Number,
  description: String,
  image: String,
  status: { type: String, enum: ['available', 'adopted'], default: 'available' }
}, { timestamps: true });

module.exports = mongoose.model('Pet', petSchema);

