// The Codecraftt menu: a toggle that slides a dark panel in from the right, its links rising one after another.
(function () {
  const btn = document.querySelector('[data-menu-toggle]');
  const menu = document.querySelector('[data-menu]');
  if (!btn || !menu) return;
  const label = btn.querySelector('[data-menu-label]');
  const es = document.documentElement.lang === 'es';
  const set = (open, focus) => {
    menu.classList.toggle('is-open', open);
    document.documentElement.classList.toggle('menu-open', open);
    menu.inert = !open;
    btn.setAttribute('aria-expanded', String(open));
    label.textContent = open ? (es ? 'Cerrar' : 'Close') : 'Menu';
    if (open) menu.querySelector('a').focus({ preventScroll: true });
    else if (focus) btn.focus({ preventScroll: true });
  };
  menu.inert = true;
  btn.addEventListener('click', () => set(!menu.classList.contains('is-open')));
  menu.addEventListener('click', (e) => { if (e.target === menu || e.target.closest('a')) set(false); });
  document.addEventListener('click', (e) => { if (menu.classList.contains('is-open') && !menu.contains(e.target) && e.target.closest('a')) set(false); });
  addEventListener('keydown', (e) => {
    if (!menu.classList.contains('is-open')) return;
    if (e.key === 'Escape') return set(false, true);
    if (e.key !== 'Tab') return;
    const stops = [...document.querySelectorAll('[data-nav] a, [data-nav] button, [data-menu] a')];
    const i = stops.indexOf(document.activeElement);
    const next = stops[(i + (e.shiftKey ? -1 : 1) + stops.length) % stops.length];
    e.preventDefault();
    next.focus();
  });
})();
