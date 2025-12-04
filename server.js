const express = require("express");
const axios = require("axios");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(express.json());
app.use(cors());
app.use(express.static("public"));

// Commission rate = 5%
const COMMISSION_RATE = 1.05;

// -------------------------
//   FAKE UPS QUOTE (TEST)
// -------------------------
app.post("/quote/ups", async (req, res) => {
  try {
    const { weight, fromZip, toZip } = req.body;

    // EXAMPLE fake UPS rate (will replace with real API later)
    const baseRate = 20 + weight * 0.5;
    const finalRate = baseRate * COMMISSION_RATE;

    res.json({
      carrier: "UPS",
      baseRate,
      finalRate,
      message: "UPS quote returned (FAKE DATA — hook real API next)."
    });
  } catch (err) {
    res.status(500).json({ error: "UPS quote error", details: err.message });
  }
});

// -------------------------
//   FAKE FEDEX QUOTE (TEST)
// -------------------------
app.post("/quote/fedex", async (req, res) => {
  try {
    const { weight, fromZip, toZip } = req.body;

    const baseRate = 18 + weight * 0.4;
    const finalRate = baseRate * COMMISSION_RATE;

    res.json({
      carrier: "FedEx",
      baseRate,
      finalRate,
      message: "FedEx quote returned (FAKE DATA — hook real API next)."
    });
  } catch (err) {
    res.status(500).json({ error: "FedEx quote error", details: err.message });
  }
});

// -------------------------
//   SERVER START
// -------------------------
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
