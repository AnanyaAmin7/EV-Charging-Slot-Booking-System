import axios from "axios";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

function App() {
  const [bookings, setBookings] = useState([]);

  const [form, setForm] = useState({
    user: "",
    vehicle: "",
    ecoCharge: "Eco Charge - C",
    date: "",
    time: "",
    period: "PM"
  });

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = () => {
    axios.get("http://localhost:5000/bookings")
      .then(res => setBookings(res.data));
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const bookSlot = () => {
    if (!form.user || !form.vehicle || !form.date || !form.time) {
      alert("Fill all fields");
      return;
    }

    axios.post("http://localhost:5000/book", {
      user: form.user,
      vehicle: form.vehicle,
      ecoCharge: form.ecoCharge,
      date: form.date,
      time: `${form.time} ${form.period}`
    }).then(res => {
      alert(res.data);

      setForm({
        user: "",
        vehicle: "",
        ecoCharge: "Eco Charge - C",
        date: "",
        time: "",
        period: "PM"
      });

      fetchBookings();
    });
  };

  return (
    <div style={container}>

      {/* HEADER */}
      <h1 style={title}>⚡ EV Charge Hub</h1>
      <p style={subtitle}>Book your charging slot smartly</p>

      {/* FORM CARD */}
      <motion.div style={card}>
        <h2 style={heading}>Book a Slot</h2>

        <input
          name="user"
          placeholder="Your Name"
          value={form.user}
          onChange={handleChange}
          style={input}
        />

        <input
          name="vehicle"
          placeholder="Vehicle Number"
          value={form.vehicle}
          onChange={handleChange}
          style={input}
        />

        <select
          name="ecoCharge"
          value={form.ecoCharge}
          onChange={handleChange}
          style={input}
        >
          <option>Eco Charge - A</option>
          <option>Eco Charge - B</option>
          <option>Eco Charge - C</option>
        </select>

        <input
          type="date"
          name="date"
          value={form.date}
          onChange={handleChange}
          style={input}
        />

        <p style={timeLabel}>Select Time:</p>

        <div style={timeRow}>
          <input
            name="time"
            placeholder="08:30"
            value={form.time}
            onChange={handleChange}
            style={{ ...input, flex: 2 }}
          />

          <select
            name="period"
            value={form.period}
            onChange={handleChange}
            style={{ ...input, flex: 1 }}
          >
            <option>AM</option>
            <option>PM</option>
          </select>
        </div>

        <button onClick={bookSlot} style={button}>
          ⚡ Book Now
        </button>
      </motion.div>

      {/* BOOKINGS */}
      <h2 style={{ marginTop: "30px" }}>Your Bookings</h2>

      {bookings.map((b, i) => (
        <div key={i} style={bookingCard}>
          <b>{b.user}</b>
          <p>{b.vehicle}</p>
          <p>{b.ecoCharge}</p>
          <p>{b.date} | {b.time}</p>
        </div>
      ))}

    </div>
  );
}

export default App;

// ================= STYLES =================

const container = {
  minHeight: "100vh",
  background: "linear-gradient(135deg,#0f2027,#203a43,#2c5364)",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  padding: "30px",
  color: "white",
  fontFamily: "Poppins"
};

const title = {
  fontSize: "32px",
  marginBottom: "5px"
};

const subtitle = {
  opacity: 0.7,
  marginBottom: "25px"
};

const card = {
  width: "100%",
  maxWidth: "420px",
  padding: "30px",
  borderRadius: "25px",
  background: "rgba(255,255,255,0.1)",
  backdropFilter: "blur(12px)",
  boxShadow: "0 0 30px rgba(0,255,150,0.3)"
};

const heading = {
  marginBottom: "20px",
  fontSize: "24px"
};

const input = {
  width: "100%",
  padding: "16px",
  margin: "12px 0",
  borderRadius: "15px",
  border: "none",
  outline: "none",
  background: "#e5e7eb",
  fontSize: "14px",
  boxSizing: "border-box"
};

const timeLabel = {
  marginTop: "10px",
  marginBottom: "5px"
};

const timeRow = {
  display: "flex",
  gap: "12px"
};

const button = {
  width: "100%",
  padding: "16px",
  marginTop: "15px",
  borderRadius: "15px",
  border: "none",
  background: "#22c55e",
  color: "white",
  fontSize: "16px",
  cursor: "pointer"
};

const bookingCard = {
  width: "100%",
  maxWidth: "420px",
  marginTop: "10px",
  padding: "15px",
  borderRadius: "15px",
  background: "rgba(255,255,255,0.1)"
};