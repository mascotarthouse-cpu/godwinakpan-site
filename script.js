const calm = matchMedia('(prefers-reduced-motion: reduce)');

// "breathe." takes one breath on load, then answers the pointer, letter by letter.
const word = document.querySelector('.breathe');
word.innerHTML = `<span class="visually-hidden">${word.textContent}</span>` + [...word.textContent].map((c) => `<span aria-hidden="true">${c}</span>`).join('');
const letters = [...word.querySelectorAll('[aria-hidden]')];
const weigh = (fn) => letters.forEach((l, i) => l.style.setProperty('--w', Math.round(600 + 300 * fn(l, i))));
if (!calm.matches) {
  let start, held = false;
  const breath = (t) => {
    start ??= t;
    const p = (t - start) / 1800;
    if (held) return;
    weigh((l, i) => { const q = Math.min(Math.max(p * 1.6 - i * 0.07, 0), 1); return Math.sin(q * Math.PI); });
    if (p < 1.1) requestAnimationFrame(breath);
  };
  document.fonts.ready.then(() => requestAnimationFrame(breath));
  const hero = document.querySelector('.hero');
  hero.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    held = true;
    weigh((l) => { const r = l.getBoundingClientRect(); return Math.max(0, 1 - Math.hypot(e.clientX - r.left - r.width / 2, e.clientY - r.top - r.height / 2) / 260); });
  });
  hero.addEventListener('pointerleave', () => weigh(() => 0));
}

// Head, Heart, Hand: the camera moves to the part you choose.
const lens = document.querySelector('.lens');
const parts = [...document.querySelectorAll('[data-part]')];
parts.forEach((b) => b.addEventListener('click', () => {
  parts.forEach((o) => o.setAttribute('aria-pressed', o === b));
  lens.dataset.view = b.dataset.part;
}));

// The reel: swipe, scroll, arrow keys or the two buttons.
const reel = document.querySelector('.reel');
const items = [...reel.querySelectorAll('li')];
const [prev, next] = document.querySelectorAll('.round');
const pad = () => parseFloat(getComputedStyle(reel).scrollPaddingInlineStart) || 0;
const at = () => { const x = reel.scrollLeft + pad(); return items.reduce((best, li, i) => (Math.abs(li.offsetLeft - x) < Math.abs(items[best].offsetLeft - x) ? i : best), 0); };
const go = (d) => { const i = Math.min(Math.max(at() + d, 0), items.length - 1); reel.scrollTo({ left: items[i].offsetLeft - pad(), behavior: calm.matches ? 'auto' : 'smooth' }); };
const ends = () => { prev.disabled = reel.scrollLeft < 8; next.disabled = reel.scrollLeft > reel.scrollWidth - reel.clientWidth - 8; };
prev.addEventListener('click', () => go(-1));
next.addEventListener('click', () => go(1));
reel.addEventListener('scroll', ends, { passive: true });
addEventListener('resize', ends);
ends();

// Drag through the years.
const dial = document.querySelector('.dial input');
const years = [...document.querySelectorAll('.years__list li')];
dial.addEventListener('input', () => {
  years.forEach((li, i) => li.classList.toggle('is-on', i === +dial.value));
  dial.setAttribute('aria-valuetext', years[dial.value].querySelector('h3').textContent);
});
