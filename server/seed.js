require('dotenv').config({ path: '../.env' });
const mongoose = require('mongoose');
const Project = require('./models/Project');
const Skill = require('./models/Skill');

const projects = [
  {
    title: 'Full-Stack Portfolio',
    description: 'A production-ready personal portfolio with a Node.js/Express backend, MongoDB Atlas database, and Vite-powered frontend.',
    longDescription: 'Built with Vite (vanilla JS), Express.js, MongoDB Atlas, and deployed on Vercel. Features include dynamic project/skills API, contact form with Gmail SMTP, rate limiting, and smooth animations.',
    tech: ['JavaScript', 'Node.js', 'Express', 'MongoDB', 'Vite'],
    imageUrl: '',
    githubUrl: 'https://github.com/Sameeth132406/portfolio',
    liveUrl: '',
    featured: true,
    order: 1,
    category: 'Web App',
  },
  {
    title: 'E-Commerce Platform',
    description: 'A full-featured online store with product catalog, cart, checkout, and order tracking. Includes an admin dashboard for inventory management.',
    longDescription: 'Built a scalable e-commerce platform. Implemented JWT authentication, Stripe payment integration, real-time inventory updates via WebSockets, and an SEO-optimized product catalog with advanced filtering.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'Stripe', 'Redux'],
    imageUrl: '',
    githubUrl: 'https://github.com/Sameeth132406/ecommerce-platform',
    liveUrl: '',
    featured: true,
    order: 2,
    category: 'Web App',
  },
  {
    title: 'Real-Time Chat Application',
    description: 'End-to-end encrypted messaging app with rooms, direct messages, file sharing, and typing indicators.',
    longDescription: 'Developed using Socket.io for real-time bidirectional communication. Features include multi-room support, private messaging, file/image sharing, message reactions, and read receipts.',
    tech: ['React', 'Socket.io', 'Node.js', 'MongoDB', 'Redis'],
    imageUrl: '',
    githubUrl: 'https://github.com/Sameeth132406/chat-app',
    liveUrl: '',
    featured: true,
    order: 3,
    category: 'Web App',
  },
  {
    title: 'REST API Boilerplate',
    description: 'Production-ready Express.js REST API starter with auth, RBAC, rate limiting, logging, and CI/CD pipeline.',
    longDescription: 'A battle-tested boilerplate for rapid API development. Features JWT + refresh token auth, role-based access control, request validation, Winston logging, Swagger docs, and Docker support.',
    tech: ['Node.js', 'Express', 'MongoDB', 'Docker', 'Swagger'],
    imageUrl: '',
    githubUrl: 'https://github.com/Sameeth132406/rest-api-boilerplate',
    liveUrl: '',
    featured: false,
    order: 4,
    category: 'API',
  },
];

const skills = [
  // Frontend
  { name: 'JavaScript (ES2024)', category: 'Frontend', level: 75, icon: 'js', order: 1 },
  { name: 'React.js', category: 'Frontend', level: 68, icon: 'react', order: 2 },
  { name: 'Next.js', category: 'Frontend', level: 55, icon: 'next', order: 3 },
  { name: 'TypeScript', category: 'Frontend', level: 50, icon: 'ts', order: 4 },
  { name: 'CSS / Tailwind', category: 'Frontend', level: 70, icon: 'css', order: 5 },
  // Backend
  { name: 'Node.js', category: 'Backend', level: 70, icon: 'node', order: 1 },
  { name: 'Express.js', category: 'Backend', level: 72, icon: 'express', order: 2 },
  { name: 'REST APIs', category: 'Backend', level: 74, icon: 'api', order: 3 },
  { name: 'Python', category: 'Backend', level: 48, icon: 'python', order: 4 },
  // Database
  { name: 'MongoDB', category: 'Database', level: 65, icon: 'mongo', order: 1 },
  { name: 'PostgreSQL', category: 'Database', level: 52, icon: 'postgres', order: 2 },
  { name: 'Redis', category: 'Database', level: 40, icon: 'redis', order: 3 },
  // DevOps
  { name: 'Git / GitHub', category: 'DevOps & Tools', level: 78, icon: 'git', order: 1 },
  { name: 'Vercel / Netlify', category: 'DevOps & Tools', level: 65, icon: 'vercel', order: 2 },
  { name: 'Docker', category: 'DevOps & Tools', level: 42, icon: 'docker', order: 3 },
  { name: 'AWS (EC2, S3)', category: 'DevOps & Tools', level: 30, icon: 'aws', order: 4 },
];

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to MongoDB Atlas');

    // Clear existing
    await Project.deleteMany({});
    await Skill.deleteMany({});
    console.log('🗑️  Cleared existing data');

    // Insert
    const insertedProjects = await Project.insertMany(projects);
    const insertedSkills = await Skill.insertMany(skills);

    console.log(`✅ Seeded ${insertedProjects.length} projects`);
    console.log(`✅ Seeded ${insertedSkills.length} skills`);
    console.log('🎉 Database seeded successfully!');
  } catch (err) {
    console.error('❌ Seed failed:', err.message);
  } finally {
    await mongoose.disconnect();
    process.exit(0);
  }
};

seed();
