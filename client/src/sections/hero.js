const ROLES = [
  'Full-Stack Developer',
  'React Enthusiast',
  'Node.js Engineer',
  'API Architect',
  'Open Source Contributor',
];

export function renderHero() {
  const el = document.getElementById('hero-content');
  el.innerHTML = `
    <div class="hero-tag">Available for opportunities</div>
    <h1 class="hero-title">
      Hi, I'm <span class="gradient-text">Sameeth</span>
      <span class="hero-typewriter"><span id="typewriter"></span><span class="cursor"></span></span>
    </h1>
    <p class="hero-desc">
      I craft beautiful, performant web applications — from pixel-perfect UIs to
      rock-solid APIs. Passionate about clean code and great user experiences.
    </p>
    <div class="hero-actions">
      <a href="#projects" class="btn btn-primary" id="hero-projects-btn">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>
        View My Work
      </a>
      <a href="#contact" class="btn btn-outline" id="hero-contact-btn">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
        Get In Touch
      </a>
      <a href="/resume.pdf" class="btn btn-outline" target="_blank" id="hero-resume-btn">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
        Resume
      </a>
    </div>
    <div class="hero-stats">
      <div>
        <div class="hero-stat-value" id="stat-years">0</div>
        <div class="hero-stat-label">Years Coding</div>
      </div>
      <div>
        <div class="hero-stat-value" id="stat-projects">0</div>
        <div class="hero-stat-label">Projects Built</div>
      </div>
      <div>
        <div class="hero-stat-value" id="stat-coffee">0</div>
        <div class="hero-stat-label">Coffees Drank</div>
      </div>
    </div>
    <a href="#about" class="hero-scroll" aria-label="Scroll down">
      <div class="hero-scroll-line"></div>
      <span>SCROLL</span>
    </a>
  `;
  initTypewriter();
  animateCounters();
  initParticleCanvas();
}

function initTypewriter() {
  const el = document.getElementById('typewriter');
  let roleIdx = 0, charIdx = 0, deleting = false;
  const type = () => {
    const role = ROLES[roleIdx];
    el.textContent = deleting ? role.slice(0, charIdx--) : role.slice(0, charIdx++);
    let delay = deleting ? 60 : 100;
    if (!deleting && charIdx > role.length) { delay = 2000; deleting = true; }
    else if (deleting && charIdx < 0) { deleting = false; charIdx = 0; roleIdx = (roleIdx + 1) % ROLES.length; delay = 400; }
    setTimeout(type, delay);
  };
  type();
}

function animateCounters() {
  const targets = [{ id: 'stat-years', end: 3, suffix: '+' }, { id: 'stat-projects', end: 20, suffix: '+' }, { id: 'stat-coffee', end: 999, suffix: '+' }];
  targets.forEach(({ id, end, suffix }) => {
    const el = document.getElementById(id);
    let current = 0;
    const step = end / 60;
    const tick = () => {
      current = Math.min(current + step, end);
      el.textContent = Math.floor(current) + suffix;
      if (current < end) requestAnimationFrame(tick);
    };
    setTimeout(tick, 800);
  });
}

function initParticleCanvas() {
  const canvas = document.getElementById('hero-canvas');
  const ctx = canvas.getContext('2d');
  let particles = [];
  const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
  resize();
  window.addEventListener('resize', resize);
  for (let i = 0; i < 60; i++) {
    particles.push({ x: Math.random() * canvas.width, y: Math.random() * canvas.height, vx: (Math.random() - 0.5) * 0.4, vy: (Math.random() - 0.5) * 0.4, r: Math.random() * 2 + 0.5, a: Math.random() });
  }
  const draw = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
      if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `hsla(262,83%,68%,${p.a * 0.5})`;
      ctx.fill();
    });
    // Connections
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x, dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          ctx.beginPath();
          ctx.strokeStyle = `hsla(262,83%,68%,${0.15 * (1 - dist / 120)})`;
          ctx.lineWidth = 0.5;
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(draw);
  };
  draw();
}
