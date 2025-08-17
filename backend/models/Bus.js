const mongoose = require('mongoose');

const seatSchema = new mongoose.Schema({
  seatNo: String,
  isBooked: { type: Boolean, default: false }
});

const busSchema = new mongoose.Schema({
  busName: String,
  source: String,
  destination: String,
  date: String,
  time: String,
  seatsAvailable: Number,
  price: Number,
  rows: Number,   // new
  cols: Number,   // new
  seats: [seatSchema] // new
});

module.exports = mongoose.model('Bus', busSchema);
