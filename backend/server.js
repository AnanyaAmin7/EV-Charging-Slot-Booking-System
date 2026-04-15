const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();
app.use(cors());
app.use(express.json());

// DB CONNECT
mongoose.connect("mongodb://localhost:27017/evDB")
  .then(() => console.log("DB Connected"))
  .catch(err => console.log(err));

// MODEL
const Booking = require("./models/Booking");

// ================= ROUTES =================

// CREATE BOOKING
app.post("/book", async (req, res) => {
  try {
    const { date, time } = req.body;

    // Prevent duplicate slot
    const exists = await Booking.findOne({ date, time });
    if (exists) {
      return res.send("❌ Slot already booked!");
    }

    const booking = new Booking(req.body);
    await booking.save();

    res.send("✅ Booking Successful");
  } catch (err) {
    res.status(500).send("Error");
  }
});

// GET ALL BOOKINGS (FIXED 404)
app.get("/bookings", async (req, res) => {
  const data = await Booking.find();
  res.json(data);
});

app.listen(5000, () => console.log("Server running on port 5000"));