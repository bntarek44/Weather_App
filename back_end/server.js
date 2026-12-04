const express = require("express");
const axios = require("axios");
const cors = require("cors");
require("dotenv").config();

const app = express();
const PORT = 5000;

app.use(cors());

// راوت لجلب الطقس
app.get("/weather/:city", async (req, res) => {
  try {
    const city = req.params.city;
    const apiKey = process.env.WEATHER_API_KEY;
    console.log(`📩 طلب جديد: ${city}`);

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric&lang=ar`;

    const response = await axios.get(url);

    // نطبع في الكونسول أهم البيانات
    res.json(response.data);
  } catch (error) {
    console.error("❌ Error fetching weather:", error.response?.data || error.message);
    res.status(500).json({ error: "خطأ أثناء جلب البيانات" });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
