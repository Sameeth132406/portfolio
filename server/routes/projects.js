const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
const Project = require('../models/Project');
const { FALLBACK_PROJECTS } = require('../data/fallback');

const isDbConnected = () => mongoose.connection.readyState === 1;

// ── Auth Middleware ───────────────────────────────────────────────────────────
const requireApiKey = (req, res, next) => {
  const key = req.headers['x-api-key'];
  if (!key || key !== process.env.API_SECRET_KEY) {
    return res.status(401).json({ error: 'Unauthorized: invalid API key' });
  }
  next();
};

// ── GET /api/projects ─────────────────────────────────────────────────────────
router.get('/', async (req, res) => {
  try {
    if (!isDbConnected()) {
      const { category, featured } = req.query;
      let data = FALLBACK_PROJECTS;
      if (category) data = data.filter(p => p.category === category);
      if (featured === 'true') data = data.filter(p => p.featured);
      return res.json({ success: true, count: data.length, data, offline: true });
    }

    const { category, featured } = req.query;
    const filter = {};
    if (category) filter.category = category;
    if (featured === 'true') filter.featured = true;

    const projects = await Project.find(filter).sort({ order: 1, createdAt: -1 });
    res.json({ success: true, count: projects.length, data: projects });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ── GET /api/projects/featured ────────────────────────────────────────────────
router.get('/featured', async (req, res) => {
  try {
    if (!isDbConnected()) {
      const data = FALLBACK_PROJECTS.filter(p => p.featured);
      return res.json({ success: true, count: data.length, data, offline: true });
    }
    const projects = await Project.find({ featured: true }).sort({ order: 1 });
    res.json({ success: true, count: projects.length, data: projects });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ── GET /api/projects/:id ─────────────────────────────────────────────────────
router.get('/:id', async (req, res) => {
  try {
    if (!isDbConnected()) {
      const project = FALLBACK_PROJECTS.find(p => p._id === req.params.id);
      if (!project) return res.status(404).json({ success: false, error: 'Project not found' });
      return res.json({ success: true, data: project, offline: true });
    }
    const project = await Project.findById(req.params.id);
    if (!project) return res.status(404).json({ success: false, error: 'Project not found' });
    res.json({ success: true, data: project });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ── POST /api/projects (protected) ───────────────────────────────────────────
router.post('/', requireApiKey, async (req, res) => {
  if (!isDbConnected()) return res.status(503).json({ success: false, error: 'Database not connected' });
  try {
    const project = new Project(req.body);
    await project.save();
    res.status(201).json({ success: true, data: project });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
});

// ── PUT /api/projects/:id (protected) ────────────────────────────────────────
router.put('/:id', requireApiKey, async (req, res) => {
  if (!isDbConnected()) return res.status(503).json({ success: false, error: 'Database not connected' });
  try {
    const project = await Project.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!project) return res.status(404).json({ success: false, error: 'Project not found' });
    res.json({ success: true, data: project });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
});

// ── DELETE /api/projects/:id (protected) ─────────────────────────────────────
router.delete('/:id', requireApiKey, async (req, res) => {
  if (!isDbConnected()) return res.status(503).json({ success: false, error: 'Database not connected' });
  try {
    const project = await Project.findByIdAndDelete(req.params.id);
    if (!project) return res.status(404).json({ success: false, error: 'Project not found' });
    res.json({ success: true, message: 'Project deleted' });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

module.exports = router;
