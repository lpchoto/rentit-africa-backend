const express = require("express");
const mysql = require("mysql2");
const bodyParser = require("body-parser");
const cors = require("cors");
const path = require("path");
require("dotenv").config();   // 👈 Load environment variables from .env

const app = express();
app.use(cors());
app.use(bodyParser.json());

// MySQL connection using .env values
const db = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
});

db.connect(err => {
  if (err) throw err;
  console.log("✅ MySQL Connected...");
});

// Serve frontend
app.use(express.static(path.join(__dirname, "public")));

// API routes
app.get("/api/loads", (req, res) => {
  db.query("SELECT * FROM loads", (err, results) => {
    if (err) throw err;
    res.json(results);
  });
});

app.get("/api/equipment", (req, res) => {
  db.query("SELECT * FROM equipment", (err, results) => {
    if (err) throw err;
    res.json(results);
  });
});

// 👇 NEW POST endpoint for adding loads
app.post("/api/loads", (req, res) => {
  const {
    loadName,
    loadCompanyName,
    loadPhone,
    loadRole,
    loadOrigin,
    loadDestination,
    loadDate,
    loadDetails
  } = req.body;

  const sql = `
    INSERT INTO loads (shipper_id, origin, destination, load_type, description, truck_required, rate_usd, load_date, status)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

  db.query(sql, [
    1, loadOrigin, loadDestination, "General Freight", loadDetails, "Truck", 0, loadDate, "available"
  ], (err, result) => {
    if (err) {
      console.error("❌ Error inserting load:", err);
      res.status(500).send("Error saving load");
    } else {
      res.json({ success: true, load_id: result.insertId });
    }
  });
});

// 👇 NEW POST endpoint for adding equipment
app.post("/api/equipment", (req, res) => {
  const {
    listOwnerName,
    listCompanyName,
    listOwnerPhone,
    listOwnerPassport,
    listEquipmentCategory,
    listEquipmentTitle,
    listLocation,
    listDailyRate,
    listMinRental,
    listOperator,
    listDeposit,
    listInsurance,
    listDelivery,
    listEquipmentDescription
  } = req.body;

  const sql = `
    INSERT INTO equipment (owner_id, name, description, category, location, daily_rate, min_rental, operator, deposit, insurance, delivery_options, status)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

  db.query(sql, [
    1,
    listEquipmentTitle,
    listEquipmentDescription,
    listEquipmentCategory,
    listLocation,
    listDailyRate,
    listMinRental,
    listOperator,
    listDeposit,
    listInsurance,
    Array.isArray(listDelivery) ? listDelivery.join(", ") : listDelivery,
    "available"
  ], (err, result) => {
    if (err) {
      console.error("❌ Error inserting equipment:", err);
      res.status(500).send("Error saving equipment");
    } else {
      res.json({ success: true, equipment_id: result.insertId });
    }
  });
});

// 👇 NEW POST endpoint for adding bookings
app.post("/api/bookings", (req, res) => {
  const {
    equipmentId,
    customerName,
    customerPhone,
    startDate,
    endDate,
    totalCost,
    status
  } = req.body;

  const sql = `
    INSERT INTO bookings (equipment_id, customer_name, customer_phone, start_date, end_date, total_cost, status)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [equipmentId, customerName, customerPhone, startDate, endDate, totalCost, status],
    (err, result) => {
      if (err) {
        console.error("❌ Error inserting booking:", err);
        res.status(500).send("Error saving booking");
      } else {
        res.json({ success: true, booking_id: result.insertId });
      }
    }
  );
});

// 👇 NEW GET endpoint for listing bookings
app.get("/api/bookings", (req, res) => {
  db.query("SELECT * FROM bookings", (err, results) => {
    if (err) {
      console.error("❌ Error fetching bookings:", err);
      res.status(500).send("Error fetching bookings");
    } else {
      res.json(results);
    }
  });
});

// 👇 Test route to confirm server is working
app.post("/api/test", (req, res) => {
  res.json({ message: "Hello from bookings test route!" });
});

// Start server using .env PORT
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running at http://localhost:${PORT}`));