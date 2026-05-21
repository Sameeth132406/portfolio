const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
const Skill = require('../models/Skill');
const { FALLBACK_SKILLS } = require('../data/fallback');

const isDbConnected = () => mongoose.connection.readyState === 1;

// ── GET /api/skills ───────────────────────────────────────────────────────────
// Returns skills grouped by category
router.get('/', async (req, res) => {
  try {
    if (!isDbConnected()) {
      return res.json({
        success: true,
        count: Object.values(FALLBACK_SKILLS).flat().length,
        data: FALLBACK_SKILLS,
        offline: true,
      });
    }

    const skills = await Skill.find().sort({ category: 1, order: 1 });

    // Group by category
    const grouped = skills.reduce((acc, skill) => {
      const cat = skill.category;
      if (!acc[cat]) acc[cat] = [];
      acc[cat].push(skill);
      return acc;
    }, {});

    res.json({ success: true, count: skills.length, data: grouped });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ── GET /api/skills/flat ─────────────────────────────────────────────────────
router.get('/flat', async (req, res) => {
  try {
    if (!isDbConnected()) {
      const flat = Object.values(FALLBACK_SKILLS).flat();
      return res.json({ success: true, count: flat.length, data: flat, offline: true });
    }
    const skills = await Skill.find().sort({ order: 1 });
    res.json({ success: true, count: skills.length, data: skills });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

module.exports = router;
