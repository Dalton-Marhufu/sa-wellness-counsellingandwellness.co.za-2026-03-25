const menuToggle = document.querySelector('.menu-toggle');
const siteMenu = document.querySelector('.site-menu');
if (menuToggle && siteMenu) {
  menuToggle.addEventListener('click', () => {
    const isOpen = siteMenu.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });
}

const targets = document.querySelectorAll('.card, .steps article, .quote-card, .contact-card, .hero-card, .trust-items div');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.16 });

targets.forEach((el) => {
  el.classList.add('reveal');
  observer.observe(el);
});

const demoSubmit = document.getElementById('demo-submit');
if (demoSubmit) {
  demoSubmit.addEventListener('click', () => {
    demoSubmit.textContent = 'Demo enquiry captured';
    demoSubmit.disabled = true;
  });
}
