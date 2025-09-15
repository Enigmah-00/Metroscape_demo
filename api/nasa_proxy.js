/**
 * nasa_proxy.js
 * 
 * A simple Node.js + Express proxy to fetch NASA API data securely.
 * Allows the frontend to request data without exposing API keys.
 */

const express = require('express');
const fetch = require('node-fetch');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Enable CORS for all requests
app.use(cors());
app.use(express.json());

/**
 * Example: Fetch NASA POWER API data
 * Endpoint: GET /api/power?lat=23.8&lon=90.4&parameters=ALLSKY_SFC_SW_DWN
 */
app.get('/api/power', async (req, res) => {
  try {
    const { lat, lon, parameters } = req.query;

    if (!lat || !lon || !parameters) {
      return res.status(400).json({ error: 'lat, lon, and parameters are required' });
    }

    const apiKey = process.env.NASA_API_KEY; // Add your NASA API key in .env
    const url = `https://power.larc.nasa.gov/api/temporal/daily/point?start=20220101&end=20221231&latitude=${lat}&longitude=${lon}&parameters=${parameters}&format=JSON&api_key=${apiKey}`;

    const response = await fetch(url);
    const data = await response.json();

    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch NASA data' });
  }
});

/**
 * Example: Fetch data from any NASA API
 * Endpoint: GET /api/general?url=<encoded API URL>
 */
app.get('/api/general', async (req, res) => {
  try {
    const { url } = req.query;
    if (!url) return res.status(400).json({ error: 'URL is required' });

    // Decode URL
    const decodedUrl = decodeURIComponent(url);

    const response = await fetch(decodedUrl);
    const data = await response.json();

    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch NASA data' });
  }
});

// Start the server
app.listen(PORT, () => {
  console.log(`NASA Proxy server running on port ${PORT}`);
});
