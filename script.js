// Mobile menu
const toggle = document.getElementById('navToggle');
const menu = document.getElementById('navMenu');

toggle.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
});

const closeMenu = () => {
  menu.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
};

menu.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', closeMenu);
});

// Close the menu when the user clicks, taps or presses outside the toggle
const onOutside = (event) => {
  if (!menu.classList.contains('open')) return;
  if (menu.contains(event.target) || toggle.contains(event.target)) return;
  closeMenu();
};
document.addEventListener('click', onOutside);
document.addEventListener('touchstart', onOutside, { passive: true });
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeMenu();
});

// Header shadow on scroll
const header = document.querySelector('.site-header');
const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 10);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Reveal on scroll
const revealTargets = document.querySelectorAll(
  '.section-head, .about-card, .skill-card, .timeline-card, .project-card, .info-card, .contact-grid'
);
revealTargets.forEach((el) => el.classList.add('reveal'));

if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  revealTargets.forEach((el) => io.observe(el));
} else {
  revealTargets.forEach((el) => el.classList.add('visible'));
}

// Current year
document.getElementById('year').textContent = new Date().toLocaleDateString('fa-IR', { year: 'numeric' });
