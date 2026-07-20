/* ============================================
   MUHSIN PORTFOLIO — script.js
   ============================================ */

/* ── CUSTOM CURSOR ── */
const cursor = document.getElementById('cursor');
const ring   = document.getElementById('cursor-ring');

let mx = 0, my = 0;  // mouse position
let rx = 0, ry = 0;  // ring position (lagged)

document.addEventListener('mousemove', e => {
  mx = e.clientX;
  my = e.clientY;
});

function animateCursor() {
  // Cursor snaps instantly
  cursor.style.left = mx + 'px';
  cursor.style.top  = my + 'px';

  // Ring lags behind for smooth trail effect
  rx += (mx - rx) * 0.12;
  ry += (my - ry) * 0.12;
  ring.style.left = rx + 'px';
  ring.style.top  = ry + 'px';

  requestAnimationFrame(animateCursor);
}
animateCursor();

/* ── SCROLL REVEAL ── */
const reveals = document.querySelectorAll('.reveal');
const intro = document.getElementById('page-intro');
const enterButton = document.getElementById('enter-portfolio');

function revealPortfolio() {
  if (!intro || intro.classList.contains('hidden')) return;
  document.body.classList.add('loaded');
  document.body.classList.remove('intro-active');
  intro.classList.add('hidden');
}

window.enterPortfolio = revealPortfolio;

window.addEventListener('load', () => {
  document.body.classList.add('loaded');
});

enterButton?.addEventListener('click', revealPortfolio);

intro?.addEventListener('click', event => {
  if (event.target === intro) revealPortfolio();
});

document.addEventListener('keydown', event => {
  if ((event.key === 'Enter' || event.key === ' ') && document.body.classList.contains('intro-active')) {
    event.preventDefault();
    revealPortfolio();
  }
});

window.addEventListener('DOMContentLoaded', () => {
  document.body.classList.add('intro-active');
});

const observer = new IntersectionObserver(entries => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      // Stagger each card by 80ms
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, i * 80);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

reveals.forEach(el => observer.observe(el));

/* ── NAV ACTIVE LINK HIGHLIGHT ── */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';

  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 200) {
      current = section.id;
    }
  });

  navLinks.forEach(link => {
    if (link.getAttribute('href') === '#' + current) {
      link.style.color = 'var(--accent)';
    } else {
      link.style.color = '';
    }
  });
});