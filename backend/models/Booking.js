const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
  user: String,
  vehicle: String,
  ecoCharge: String,
  date: String,
  time: String
});

module.exports = mongoose.model("Booking", bookingSchema);