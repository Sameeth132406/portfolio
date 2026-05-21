import { getProjects } from '../api.js';

const EMOJIS = { 'Web App': '🌐', 'API': '⚡', 'Mobile': '📱', 'CLI': '💻', 'ML/AI': '🤖', 'Other': '🔧' };
const CATEGORIES = ['All', 'Web App', 'API', 'Mobile', 'ML/AI'];

let allProjects = [];
let activeFilter = 'All';

export async function renderProjects() {
  const el = document.getElementById('projects-content');
  el.innerHTML = `
    <div class="section-tag reveal">Portfolio</div>
    <h2 class="section-title reveal reveal-delay-1">Featured <span class="gradient-text">Projects</span></h2>
    <p class="section-subtitle reveal reveal-delay-2">
      A selection of things I've built — from full-stack web apps to REST APIs.
      Each project reflects a real problem solved with clean code.
    </p>
    <div class="projects-filter reveal reveal-delay-2" id="projects-filter"></div>
    <div class="projects-grid" id="projects-grid">
      ${[1,2,3].map(() => `<div class="glass-card skeleton" style="height:420px"></div>`).join('')}
    </div>
  `;

  renderFilterButtons(document.getElementById('projects-filter'));

  try {
    const res = await getProjects();
    allProjects = res.data || [];
    renderCards(document.getElementById('projects-grid'), allProjects);
    initTiltEffect();
  } catch (err) {
    document.getElementById('projects-grid').innerHTML = `
      <div class="error-state" style="grid-column:1/-1">
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
        <p>Could not load projects. Is the server running?</p>
        <p style="font-size:0.8rem;margin-top:4px;">${err.message}</p>
      </div>
    `;
  }
}

function renderFilterButtons(container) {
  container.innerHTML = CATEGORIES.map(cat => `
    <button class="filter-btn ${cat === activeFilter ? 'active' : ''}" data-cat="${cat}">${cat}</button>
  `).join('');

  container.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      activeFilter = btn.dataset.cat;
      container.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filtered = activeFilter === 'All' ? allProjects : allProjects.filter(p => p.category === activeFilter);
      renderCards(document.getElementById('projects-grid'), filtered);
      initTiltEffect();
    });
  });
}

function getRepoName(url) {
  if (!url) return null;
  try {
    const parts = new URL(url).pathname.replace(/^\//, '').split('/');
    return parts.length >= 2 ? parts[1] : parts[0];
  } catch {
    return null;
  }
}

function renderCards(container, projects) {
  if (!projects.length) {
    container.innerHTML = `<div class="error-state" style="grid-column:1/-1"><p>No projects in this category yet.</p></div>`;
    return;
  }
  const hues = [262, 200, 160, 30, 320, 50];
  container.innerHTML = projects.map((p, i) => {
    const hue = hues[i % hues.length];
    const repoName = getRepoName(p.githubUrl);
    return `
    <div class="glass-card project-card" data-id="${p._id || i}">
      <div class="project-image" style="background:linear-gradient(135deg,hsl(${hue},30%,12%),hsl(222,30%,14%))">
        <span>${EMOJIS[p.category] || '🔧'}</span>
        <div class="project-image-overlay"></div>
        ${p.githubUrl ? `
        <a href="${p.githubUrl}" target="_blank" rel="noopener" class="project-repo-chip" aria-label="View repository">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>
          ${repoName || 'repo'}
        </a>` : ''}
      </div>
      <div class="project-body">
        ${p.featured ? `<div class="project-featured-badge">⭐ Featured</div>` : ''}
        <div class="project-title">${p.title}</div>
        <div class="project-desc">${p.description}</div>
        <div class="project-tech">
          ${p.tech.map(t => `<span class="tech-badge">${t}</span>`).join('')}
        </div>
        <div class="project-links">
          ${p.githubUrl ? `<a href="${p.githubUrl}" target="_blank" rel="noopener" class="project-link github-link">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>
            View Repository
          </a>` : ''}
          ${p.liveUrl ? `<a href="${p.liveUrl}" target="_blank" rel="noopener" class="project-link primary">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
            Live Demo
          </a>` : ''}
        </div>
      </div>
    </div>
  `}).join('');
}

function initTiltEffect() {
  document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(800px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) scale(1.02)`;
    });
    card.addEventListener('mouseleave', () => { card.style.transform = ''; });
  });
}
