const menus = [...document.querySelectorAll('.nav-dropdown, .mobile-nav')];
for (const menu of menus) {
  menu.addEventListener('toggle', () => {
    if (!menu.open) return;
    for (const other of menus) {
      if (other !== menu) other.open = false;
    }
  });
}
document.addEventListener('pointerdown', (event) => {
  for (const menu of menus) {
    if (menu.open && !menu.contains(event.target)) menu.open = false;
  }
});
document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;
  for (const menu of menus) {
    if (!menu.open) continue;
    menu.open = false;
    menu.querySelector('summary').focus();
  }
});

const motion = window.matchMedia('(prefers-reduced-motion: no-preference)');
if (motion.matches && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      observer.unobserve(entry.target);
      if (motion.matches) entry.target.classList.add('is-entering');
    }
  }, { rootMargin: '0px 0px 12px' });

  const sections = document.querySelectorAll(
    '.section-head, .card, .catalog-tile, .feature-content > div, .updates-list, .outro-inner > div',
  );
  for (const section of sections) {
    if (section.getBoundingClientRect().top > window.innerHeight) observer.observe(section);
  }
}
