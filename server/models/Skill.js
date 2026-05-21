const mongoose = require('mongoose');

const skillSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Skill name is required'],
      trim: true,
    },
    category: {
      type: String,
      required: true,
      enum: ['Frontend', 'Backend', 'Database', 'DevOps & Tools', 'Languages'],
    },
    level: {
      type: Number,
      required: true,
      min: [1, 'Level must be at least 1'],
      max: [100, 'Level cannot exceed 100'],
    },
    icon: {
      type: String,
      default: 'code',
    },
    order: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Skill', skillSchema);
