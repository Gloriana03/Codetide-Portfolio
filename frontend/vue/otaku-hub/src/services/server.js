// server.js
import express from 'express';
import https from 'https';
import fs from 'fs';
import cors from 'cors';
import axios from 'axios';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5030;

// 🔐 Load HTTPS certificate and key
const key = fs.readFileSync('./localhost-key.pem');
const cert = fs.readFileSync('./localhost.pem');

// ✅ CORS setup to allow frontend access
app.use(cors({
  origin: ['https://localhost:5173'],
  methods: ['GET', 'POST'],
  credentials: true,
  allowedHeaders: ['Content-Type', 'X-MAL-CLIENT-ID'],
}));

app.use(express.json());

// 🔑 MAL API config
const CLIENT_ID = process.env.CLIENT_ID;
const MAL_API_BASE = 'https://api.myanimelist.net/v2/anime/ranking';

// === Proxy to fetch trending anime ===
app.get('/api/anime/trending', async (req, res) => {
  if (!CLIENT_ID) {
    return res.status(500).json({ error: 'Missing CLIENT_ID in environment.' });
  }

  const fields = [
    'id',
    'title',
    'main_picture',
    'synopsis',
    'mean',
    'num_episodes',
    'start_date',
    'genres',
    'studios',
    'trailer'
  ].join(',');

  try {
    const response = await axios.get(`${MAL_API_BASE}?ranking_type=airing&limit=20&fields=${fields}`, {
      headers: {
        'X-MAL-CLIENT-ID': CLIENT_ID,
      },
    });

    res.json(response.data);
  } catch (error) {
    const status = error.response?.status || 500;
    const msg = error.response?.data || error.message;
    console.error('❌ Error fetching anime data:', msg);

    res.status(status).json({
      error: 'Failed to fetch trending anime',
      message: msg,
    });
  }
});

// === Proxy to fetch seasonal anime (fallback using Jikan API) ===
app.get('/api/anime/seasonal', async (req, res) => {
  try {
    const response = await axios.get('https://api.jikan.moe/v4/seasons/now');
    res.json(response.data);
  } catch (error) {
    console.error('❌ Error fetching seasonal anime:', error.message);
    res.status(500).json({ error: 'Failed to fetch seasonal anime' });
  }
});

// === Proxy to fetch upcoming anime (fallback using Jikan API) ===
app.get('/api/anime/upcoming', async (req, res) => {
  try {
    const response = await axios.get('https://api.jikan.moe/v4/seasons/upcoming');
    res.json(response.data);
  } catch (error) {
    console.error('❌ Error fetching upcoming anime:', error.message);
    res.status(500).json({ error: 'Failed to fetch upcoming anime' });
  }
});

// === Health check ===
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

// === Global error handler ===
app.use((err, req, res, next) => {
  console.error('❌ Uncaught server error:', err);
  res.status(500).json({
    error: 'Internal Server Error',
    message: process.env.NODE_ENV === 'development' ? err.message : undefined,
  });
});

// === Start HTTPS Server ===
const httpsServer = https.createServer({ key, cert }, app);
httpsServer.listen(PORT, () => {
  console.log(`🔒 Secure server is running at https://localhost:${PORT}`);
});
