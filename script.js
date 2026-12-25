// The sightline: from Godwin's glasses in the portrait to the eagle's eye in the logo.
const hero = document.querySelector('.hero');
const sight = hero.querySelector('.sight');
const centre = (el) => { const r = el.getBoundingClientRect(), h = hero.getBoundingClientRect(); return [r.left + r.width / 2 - h.left, r.top + r.height / 2 - h.top]; };
const aim = () => {
  const [x1, y1] = centre(hero.querySelector('[data-eye]')), [x2, y2] = centre(hero.querySelector('[data-target]'));
  const a = Math.atan2(y2 - y1, x2 - x1), r = 11, t = 16; // stop at the edge of each ring
  sight.style.setProperty('--x', `${x1 + Math.cos(a) * r}px`);
  sight.style.setProperty('--y', `${y1 + Math.sin(a) * r}px`);
  sight.style.setProperty('--a', `${a}rad`);
  sight.style.setProperty('--len', `${Math.hypot(x2 - x1, y2 - y1) - r - t}px`);
  sight.classList.add('is-set');
};
aim();
new ResizeObserver(aim).observe(hero);
document.fonts?.ready.then(aim);

// On wide screens the index always holds one cover open beside it.
const wide = matchMedia('(min-width: 60.01rem)');
document.querySelectorAll('.index summary').forEach((s) => s.addEventListener('click', (e) => { if (wide.matches && s.parentElement.open) e.preventDefault(); }));
