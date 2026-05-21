require('dotenv').config({ path: '../.env' });
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const rateLimit = require('express-rate-limit');

const projectsRouter = require('./routes/projects');
const skillsRouter = require('./routes/skills');
const contactRouter = require('./routes/contact');

const app = express();
const PORT = process.env.PORT || 3001;

// Expose DB connection state so routes can detect offline mode
app.locals.dbConnected = false;

// ── Rate Limiting ─────────────────────────────────────────────────────────────
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
});
app.use(limiter);

// ── Middleware ────────────────────────────────────────────────────────────────
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:5173',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'x-api-key'],
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ── Routes ────────────────────────────────────────────────────────────────────
app.use('/api/projects', projectsRouter);
app.use('/api/skills', skillsRouter);
app.use('/api/contact', contactRouter);

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    db: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected (using fallback data)',
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal server error', message: err.message });
});

// ── Database Connection ───────────────────────────────────────────────────────
const startServer = async () => {
  // Always start the HTTP server first
  app.listen(PORT, () => {
    console.log(`🚀 Server running at http://localhost:${PORT}`);
  });

  // Attempt MongoDB connection; run in fallback mode if it fails
  const mongoUri = process.env.MONGO_URI;
  const isPlaceholder = !mongoUri || mongoUri.includes('your_username') || mongoUri.includes('xxxxx');

  if (isPlaceholder) {
    console.warn('⚠️  MONGO_URI not configured — running in OFFLINE MODE (using fallback data).');
    console.warn('    To enable DB: set MONGO_URI in .env with your MongoDB Atlas connection string.');
    return;
  }

  try {
    await mongoose.connect(mongoUri, { serverSelectionTimeoutMS: 5000 });
    app.locals.dbConnected = true;
    console.log('✅ Connected to MongoDB Atlas');
  } catch (err) {
    console.warn(`⚠️  MongoDB connection failed: ${err.message}`);
    console.warn('    Running in OFFLINE MODE — serving static fallback data.');
  }
};

startServer();

module.exports = app;
