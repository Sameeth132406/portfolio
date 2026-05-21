import { getSkills } from '../api.js';

export async function renderSkills() {
  const el = document.getElementById('skills-content');
  el.innerHTML = `
    <div class="section-tag reveal">Expertise</div>
    <h2 class="section-title reveal reveal-delay-1">Technical <span class="gradient-text">Skills</span></h2>
    <p class="section-subtitle reveal reveal-delay-2">Technologies I use to bring ideas to life.</p>
    <div class="skills-categories" id="skills-categories">
      ${[1,2,3,4].map(() => `<div class="glass-card skeleton" style="height:280px"></div>`).join('')}
    </div>
  `;

  try {
    const res = await getSkills();
    const grouped = res.data || {};
    const container = document.getElementById('skills-categories');
    container.innerHTML = Object.entries(grouped).map(([cat, skills], i) => `
      <div class="glass-card skill-category-card reveal" style="transition-delay:${i * 0.1}s">
        <div class="skill-category-title">${cat}</div>
        ${skills.map(s => `
          <div class="skill-item">
            <div class="skill-meta">
              <span class="skill-name">${s.name}</span>
              <span class="skill-level">${s.level}%</span>
            </div>
            <div class="skill-bar-track">
              <div class="skill-bar-fill" data-level="${s.level}" style="width:0%"></div>
            </div>
          </div>
        `).join('')}
      </div>
    `).join('');

    // Animate bars on scroll
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.querySelectorAll('.skill-bar-fill').forEach(bar => {
            setTimeout(() => { bar.style.width = bar.dataset.level + '%'; }, 200);
          });
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });

    document.querySelectorAll('.skill-category-card').forEach(c => observer.observe(c));
  } catch (err) {
    document.getElementById('skills-categories').innerHTML = `
      <div class="error-state" style="grid-column:1/-1">
        <p>Could not load skills. Is the server running?</p>
      </div>
    `;
  }
}
