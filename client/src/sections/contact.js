import { sendContact } from '../api.js';

export function renderContact() {
  const el = document.getElementById('contact-content');
  el.innerHTML = `
    <div class="section-tag reveal">Contact</div>
    <h2 class="section-title reveal reveal-delay-1">Let's <span class="gradient-text">Work Together</span></h2>
    <p class="section-subtitle reveal reveal-delay-2">
      Have a project in mind or just want to say hi?
      My inbox is always open — I'll reply within 24 hours.
    </p>
    <div class="contact-grid">
      <div class="glass-card contact-info-card reveal">
        <div class="contact-info-title">Get In Touch</div>
        <p class="contact-info-text">
          Whether you need a full-stack web app, a REST API, or just some code review,
          let's chat about how I can help.
        </p>
        <div class="contact-item">
          <div class="contact-icon">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
          </div>
          <div>
            <div class="contact-item-label">Email</div>
            <div class="contact-item-value">sameethsamit@gmail.com</div>
          </div>
        </div>
        <div class="contact-item">
          <div class="contact-icon">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
          </div>
          <div>
            <div class="contact-item-label">Location</div>
            <div class="contact-item-value">India 🇮🇳</div>
          </div>
        </div>
        <div class="contact-item">
          <div class="contact-icon">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
          </div>
          <div>
            <div class="contact-item-label">Response Time</div>
            <div class="contact-item-value">Within 24 hours</div>
          </div>
        </div>
        <div class="contact-socials">
          <a href="https://github.com/Sameeth132406" target="_blank" class="social-btn" aria-label="GitHub">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>
          </a>
          <a href="https://www.linkedin.com/in/sameeth-prem-629a48327" target="_blank" class="social-btn" aria-label="LinkedIn">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
          </a>
          <a href="https://twitter.com/Sameeth132406" target="_blank" class="social-btn" aria-label="Twitter">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/></svg>
          </a>
        </div>
      </div>

      <div class="glass-card contact-form-card reveal reveal-delay-2">
        <div class="form-title">Send a Message</div>
        <form id="contact-form" novalidate>
          <div class="form-row">
            <div class="form-group">
              <label class="form-label" for="contact-name">Name</label>
              <input type="text" id="contact-name" name="name" class="form-control" placeholder="John Doe" autocomplete="name" />
              <div class="form-error" id="err-name"></div>
            </div>
            <div class="form-group">
              <label class="form-label" for="contact-email">Email</label>
              <input type="email" id="contact-email" name="email" class="form-control" placeholder="john@example.com" autocomplete="email" />
              <div class="form-error" id="err-email"></div>
            </div>
          </div>
          <div class="form-group">
            <label class="form-label" for="contact-subject">Subject</label>
            <input type="text" id="contact-subject" name="subject" class="form-control" placeholder="Project inquiry..." />
            <div class="form-error" id="err-subject"></div>
          </div>
          <div class="form-group">
            <label class="form-label" for="contact-message">Message</label>
            <textarea id="contact-message" name="message" class="form-control" rows="5" placeholder="Tell me about your project..."></textarea>
            <div class="form-error" id="err-message"></div>
          </div>
          <button type="submit" class="btn btn-primary btn-submit" id="submit-btn">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
            Send Message
          </button>
        </form>
      </div>
    </div>
  `;

  initContactForm();
}

function initContactForm() {
  const form = document.getElementById('contact-form');
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!validate()) return;

    const btn = document.getElementById('submit-btn');
    btn.disabled = true;
    btn.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="animation:spin 1s linear infinite"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg> Sending...`;

    const data = {
      name: form.name.value.trim(),
      email: form.email.value.trim(),
      subject: form.subject.value.trim(),
      message: form.message.value.trim(),
    };

    try {
      const res = await sendContact(data);
      showToast(res.message || 'Message sent!', 'success');
      form.reset();
    } catch (err) {
      showToast(err.message || 'Failed to send. Please try again.', 'error');
    } finally {
      btn.disabled = false;
      btn.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg> Send Message`;
    }
  });
}

function validate() {
  let ok = true;
  const clear = (id) => { document.getElementById(id).textContent = ''; document.getElementById(id.replace('err-', 'contact-')).classList.remove('error'); };
  const err = (id, msg) => { document.getElementById(id).textContent = msg; document.getElementById(id.replace('err-', 'contact-')).classList.add('error'); ok = false; };

  clear('err-name'); clear('err-email'); clear('err-subject'); clear('err-message');
  const f = document.getElementById('contact-form');
  if (!f.name.value.trim()) err('err-name', 'Name is required');
  if (!f.email.value.trim() || !/\S+@\S+\.\S+/.test(f.email.value)) err('err-email', 'Valid email is required');
  if (!f.subject.value.trim()) err('err-subject', 'Subject is required');
  if (f.message.value.trim().length < 10) err('err-message', 'Message must be at least 10 characters');
  return ok;
}

function showToast(message, type = 'success') {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 4100);
}
