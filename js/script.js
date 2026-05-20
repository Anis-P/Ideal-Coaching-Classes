// Disable right-click globally
document.addEventListener('contextmenu', e => e.preventDefault());
document.addEventListener('keydown', e => {
  // Disable F12, Ctrl+Shift+I/J/C, Ctrl+U
  if (e.key === 'F12' ||
      (e.ctrlKey && e.shiftKey && ['I','J','C'].includes(e.key.toUpperCase())) ||
      (e.ctrlKey && e.key.toUpperCase() === 'U')) {
    e.preventDefault();
  }
});

// Sticky nav
const nav = document.querySelector('.nav');
const onScroll = () => {
  if (window.scrollY > 30) nav.classList.add('scrolled'); else nav.classList.remove('scrolled');
  const top = document.querySelector('.fab-top');
  if (top) { if (window.scrollY > 400) top.classList.add('show'); else top.classList.remove('show'); }
};
window.addEventListener('scroll', onScroll, {passive:true});
onScroll();

// Mobile menu
const toggle = document.querySelector('.menu-toggle');
const links = document.querySelector('.nav-links');
if (toggle) toggle.addEventListener('click', () => links.classList.toggle('open'));
document.querySelectorAll('.nav-links a').forEach(a => a.addEventListener('click', () => links.classList.remove('open')));

// Scroll to top
const fabTop = document.querySelector('.fab-top');
if (fabTop) fabTop.addEventListener('click', () => window.scrollTo({top:0,behavior:'smooth'}));

// Reveal on scroll
const io = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
}, {threshold:.12});
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// Counter animation
const counterIO = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      const el = e.target;
      const target = +el.dataset.count;
      const suffix = el.dataset.suffix || '';
      let cur = 0;
      const step = Math.max(1, target / 60);
      const tick = () => {
        cur += step;
        if (cur >= target) { el.textContent = target.toLocaleString() + suffix; return; }
        el.textContent = Math.floor(cur).toLocaleString() + suffix;
        requestAnimationFrame(tick);
      };
      tick();
      counterIO.unobserve(el);
    }
  });
}, {threshold:.4});
document.querySelectorAll('[data-count]').forEach(el => counterIO.observe(el));

// FAQ toggle
document.querySelectorAll('.faq-item').forEach(item => {
  item.querySelector('.faq-q').addEventListener('click', () => item.classList.toggle('open'));
});

// Inquiry form
const form = document.querySelector('#inquiryForm');
if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    const msg = form.querySelector('.form-msg');
    msg.classList.add('show');
    msg.textContent = '✓ Thank you! Our team will contact you within 24 hours.';
    form.reset();
    setTimeout(() => msg.classList.remove('show'), 5000);
  });
}

// Set active nav link
const path = location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-links a').forEach(a => {
  const href = a.getAttribute('href');
  if (href === path || (path === '' && href === 'index.html')) a.classList.add('active');
});
