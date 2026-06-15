/* ═══════════════════════════════════════════════════════════════
   NADA IBRAHIM — Portfolio JS
   Features: nav scroll effect, mobile menu, scroll animations,
             contact form handling
═══════════════════════════════════════════════════════════════ */

/* ── 1. Nav scroll effect ───────────────────────────────────── */
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 30);
}, { passive: true });

/* ── 2. Mobile menu toggle ──────────────────────────────────── */
const navToggle = document.getElementById('navToggle');
const navLinks  = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', isOpen);
});

// Close menu when a link is clicked
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

/* ── 3. Smooth scroll for anchor links ─────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 72; // nav height
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

/* ── 4. Scroll-triggered fade-up animations ─────────────────── */
const animateEls = document.querySelectorAll([
  '.section-header',
  '.about-body',
  '.about-skills',
  '.edu-card',
  '.course-card',
  '.xp-company',
  '.contact-info',
  '.contact-form-wrap',
  '.hero-eyebrow',
  '.hero-name',
  '.hero-tagline',
  '.hero-actions',
  '.hero-socials',
  '.hero-right',
  '.skill-tag',
].join(', '));

animateEls.forEach(el => el.classList.add('fade-up'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

animateEls.forEach(el => observer.observe(el));

/* ── 5. Contact form — client-side handling ─────────────────── */
const form     = document.getElementById('contactForm');
const formNote = document.getElementById('formNote');

if (form) {
  form.addEventListener('submit', function (e) {
    e.preventDefault();

    // Basic validation
    const required = form.querySelectorAll('[required]');
    let valid = true;
    required.forEach(field => {
      if (!field.value.trim()) {
        valid = false;
        field.style.borderColor = '#e05a5a';
        field.addEventListener('input', () => { field.style.borderColor = ''; }, { once: true });
      }
    });

    if (!valid) {
      formNote.textContent = 'Please fill in all required fields.';
      formNote.style.color = '#e05a5a';
      return;
    }

    // Simulate sending (replace with real endpoint / EmailJS / Formspree)
    const btn = form.querySelector('button[type="submit"]');
    btn.disabled = true;
    btn.textContent = 'Sending…';

    setTimeout(() => {
      formNote.textContent = '✓ Message sent! I will get back to you soon.';
      formNote.style.color = '#4a7c59';
      form.reset();
      btn.disabled = false;
      btn.innerHTML = 'Send Message <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>';

      // Clear note after 5s
      setTimeout(() => { formNote.textContent = ''; }, 5000);
    }, 1200);
  });
}
