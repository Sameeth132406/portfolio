export function renderAbout() {
  const el = document.getElementById('about-content');
  el.innerHTML = `
    <div class="about-grid">
      <div class="about-image-wrap reveal">
        <div class="about-avatar">🧑‍💻</div>
        <div class="about-badge">🚀 Open to Work</div>
      </div>
      <div class="about-text">
        <div class="section-tag reveal">About Me</div>
        <h2 class="reveal reveal-delay-1">Turning ideas into <span class="gradient-text">digital reality</span></h2>
        <p class="about-bio reveal reveal-delay-2">
          Hey! I'm a passionate full-stack developer with 3+ years of experience building
          web applications that people actually enjoy using. I specialize in the JavaScript
          ecosystem — React on the frontend, Node.js on the backend, and MongoDB for data.
        </p>
        <p class="about-bio reveal reveal-delay-2">
          I care deeply about writing clean, maintainable code, building accessible UIs,
          and shipping fast. When I'm not coding, I'm exploring open-source projects,
          learning new tech, or brewing the perfect cup of coffee ☕
        </p>
        <div class="about-stats-row reveal reveal-delay-3">
          <div class="about-stat">
            <div class="about-stat-num gradient-text">3+</div>
            <div class="about-stat-txt">Years Exp.</div>
          </div>
          <div class="about-stat">
            <div class="about-stat-num gradient-text">20+</div>
            <div class="about-stat-txt">Projects</div>
          </div>
          <div class="about-stat">
            <div class="about-stat-num gradient-text">10+</div>
            <div class="about-stat-txt">Happy Clients</div>
          </div>
          <div class="about-stat">
            <div class="about-stat-num gradient-text">∞</div>
            <div class="about-stat-txt">Curiosity</div>
          </div>
        </div>
        <div class="reveal reveal-delay-3" style="display:flex;gap:12px;flex-wrap:wrap;">
          <a href="#contact" class="btn btn-primary">Let's Work Together</a>
          <a href="https://github.com/Sameeth132406" target="_blank" class="btn btn-outline">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>
            GitHub
          </a>
        </div>
      </div>
    </div>
  `;
}
