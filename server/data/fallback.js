/**
 * Fallback static data served when MongoDB is unavailable.
 * Edit this to always keep your portfolio up-to-date even without a database.
 */

const FALLBACK_PROJECTS = [
  {
    _id: 'fb-1',
    title: 'Full-Stack Portfolio',
    description: 'A production-ready personal portfolio with a Node.js/Express backend, MongoDB Atlas database, and Vite-powered frontend.',
    longDescription: 'Built with Vite (vanilla JS), Express.js, MongoDB Atlas, and deployed on Vercel. Features include dynamic project/skills API, contact form with Gmail SMTP, rate limiting, and smooth GSAP animations.',
    tech: ['JavaScript', 'Node.js', 'Express', 'MongoDB', 'Vite', 'GSAP'],
    imageUrl: '',
    githubUrl: 'https://github.com/Sameeth132406/portfolio',
    liveUrl: '',
    featured: true,
    order: 1,
    category: 'Web App',
  },
  {
    _id: 'fb-2',
    title: 'E-Commerce Platform',
    description: 'A full-featured online store with product catalog, cart, checkout, and order tracking. Includes an admin dashboard for inventory management.',
    longDescription: 'Built a scalable e-commerce platform supporting thousands of concurrent users. Implemented JWT authentication, Stripe payment integration, real-time inventory updates via WebSockets.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'Stripe', 'Redux'],
    imageUrl: '',
    githubUrl: 'https://github.com/Sameeth132406/ecommerce-platform',
    liveUrl: '',
    featured: true,
    order: 2,
    category: 'Web App',
  },
  {
    _id: 'fb-3',
    title: 'Real-Time Chat App',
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
    _id: 'fb-4',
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

const FALLBACK_SKILLS = {
  Frontend: [
    { name: 'JavaScript (ES2024)', level: 75, icon: 'js', order: 1 },
    { name: 'React.js', level: 68, icon: 'react', order: 2 },
    { name: 'Next.js', level: 55, icon: 'next', order: 3 },
    { name: 'TypeScript', level: 50, icon: 'ts', order: 4 },
    { name: 'CSS / Tailwind', level: 70, icon: 'css', order: 5 },
  ],
  Backend: [
    { name: 'Node.js', level: 70, icon: 'node', order: 1 },
    { name: 'Express.js', level: 72, icon: 'express', order: 2 },
    { name: 'REST APIs', level: 74, icon: 'api', order: 3 },
    { name: 'Python', level: 48, icon: 'python', order: 4 },
  ],
  Database: [
    { name: 'MongoDB', level: 65, icon: 'mongo', order: 1 },
    { name: 'PostgreSQL', level: 52, icon: 'postgres', order: 2 },
    { name: 'Redis', level: 40, icon: 'redis', order: 3 },
  ],
  'DevOps & Tools': [
    { name: 'Git / GitHub', level: 78, icon: 'git', order: 1 },
    { name: 'Vercel / Netlify', level: 65, icon: 'vercel', order: 2 },
    { name: 'Docker', level: 42, icon: 'docker', order: 3 },
    { name: 'AWS (EC2, S3)', level: 30, icon: 'aws', order: 4 },
  ],
};

module.exports = { FALLBACK_PROJECTS, FALLBACK_SKILLS };
