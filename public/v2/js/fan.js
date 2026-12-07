// The hero's hand: desktop and phone pages side by side along one shallow arc, desk, phone, desk, phone, every one
// a real theme. Dealt up on arrival, a card lifts and names its theme under the pointer while its swatch on the
// proof's colour bar lights, a card opens its theme below, and "Deal again" gathers the hand and deals nine others.
(function () {
  const fan = document.querySelector('[data-fan]');
  if (!fan) return;
  const hero = fan.closest('.hero');
  const hand = fan.querySelector('[data-fan-hand]');
  const pool = JSON.parse(fan.querySelector('[data-fan-pool]').textContent);
  const bySlug = Object.fromEntries(pool.map((p) => [p.slug, p]));
  const bar = document.querySelector('[data-chips]');
  const chips = bar ? [...bar.children] : [];
  const reduce = HM.reduce.matches;
  const cards = [...hand.querySelectorAll('.card')];
  const desks = cards.filter((c) => c.dataset.kind === 'desk');
  const phones = cards.filter((c) => c.dataset.kind === 'phone');
  // left to right: desk, phone, desk, phone ... desk
  const row = [];
  desks.forEach((d, i) => { row.push(d); if (phones[i]) row.push(phones[i]); });
  const mid = (row.length - 1) / 2;
  let up = null, pan = 0;

  // the row is a loop: each card's centre along it, shifted by the drag and wrapped so the hand never runs out
  const place = () => {
    const W = desks[0].offsetWidth || 400, P = phones[0] ? phones[0].offsetWidth : W * 0.3;
    const gap = Math.max(14, W * 0.07);
    const xs = [];
    let x = 0;
    row.forEach((c, k) => { const w = c.dataset.kind === 'desk' ? W : P; if (k) x += gap; xs.push(x + w / 2); x += w; });
    const c0 = xs[Math.round(mid)], T = x + gap;
    const wrap = (v) => ((((v + T / 2) % T) + T) % T) - T / 2;
    return { W, T, spots: row.map((c, k) => ({ c, x: wrap(xs[k] - c0 + pan) })) };
  };
  const layout = () => {
    const { W, T, spots } = place();
    const ux = up ? spots[row.indexOf(up)].x : null;
    spots.forEach(({ c, x }) => {
      // a shallow arc and a slight lean, from the card's place on screen
      const u = x / W, d = ux === null ? 0 : x - ux;
      let y = u * u * W * 0.055, r = u * 2.9;
      if (c === up) { y -= W * 0.1; r *= 0.4; }
      else if (ux !== null) x += Math.sign(d) * W * (Math.abs(d) < W ? 0.06 : 0.035);
      // a card wrapping round the back of the loop jumps there instead of sliding across the hand
      const jump = c._x !== undefined && Math.abs(x - c._x) > T / 2;
      c._x = x;
      if (jump) c.classList.add('is-wrap');
      c.style.setProperty('--t', `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) rotate(${r.toFixed(2)}deg)`);
      if (jump) { void c.offsetWidth; c.classList.remove('is-wrap'); }
      c.style.zIndex = String(20 - Math.round((Math.abs(x) / W) * 2));
      c.classList.toggle('is-up', c === up);
    });
    if (bar) {
      bar.classList.toggle('is-pick', ui >= 0);
      chips.forEach((ch, k) => ch.classList.toggle('is-pick', k === ui));
    }
  };
  const gather = () => row.forEach((c, k) => { c.style.setProperty('--t', `translate(${(k - mid) * 4}px, 170%) rotate(${(k - mid) * 1.2}deg)`); c.classList.remove('is-up'); delete c._x; });
  const deal = (delay = 0) => {
    pan = 0;
    row.forEach((c, k) => { c.style.transitionDelay = reduce ? '0ms' : `${delay + Math.abs(k - mid) * 55}ms`; });
    requestAnimationFrame(() => requestAnimationFrame(layout));
    setTimeout(() => row.forEach((c) => { c.style.transitionDelay = ''; }), delay + 1100);
  };
  // the proof's marks draw in and its colour bar rises, swatch by swatch, as the hand lands
  chips.forEach((ch, k) => { ch.style.transitionDelay = reduce ? '0ms' : `${520 + k * 45}ms`; });
  requestAnimationFrame(() => requestAnimationFrame(() => hero.classList.add('is-proofed')));
  setTimeout(() => chips.forEach((ch) => { ch.style.transitionDelay = ''; }), 1600);
  requestAnimationFrame(() => requestAnimationFrame(() => hero.classList.add('is-in')));
  if (reduce) layout(); else { gather(); deal(200); }

  const lift = (c) => { if (c === up || drag) return; up = c; layout(); };
  hand.addEventListener('pointerover', (e) => { const c = e.target.closest('.card'); if (c && e.pointerType === 'mouse') lift(c); });
  hand.addEventListener('focusin', (e) => {
    const c = e.target.closest('.card'); if (!c) return;
    // a card tabbed to off screen slides the row until it's in view
    const x = place().spots[row.indexOf(c)].x;
    if (Math.abs(x) > hero.clientWidth / 2 - c.offsetWidth / 2) pan -= x;
    lift(c);
  });
  hand.addEventListener('pointerleave', () => { up = null; layout(); });
  hand.addEventListener('focusout', (e) => { if (!hand.contains(e.relatedTarget)) { up = null; layout(); } });
  // the colour bar works the other way too: a swatch under the pointer lifts its card
  chips.forEach((ch, k) => { ch.addEventListener('pointerenter', () => lift(row[k])); ch.addEventListener('pointerleave', () => { up = null; layout(); }); });
  addEventListener('resize', layout);
  if ('ResizeObserver' in window) new ResizeObserver(() => layout()).observe(desks[0]);

  if (!reduce) hero.addEventListener('pointermove', (e) => {
    const dx = (e.clientX / innerWidth - 0.5) * 2;
    hand.style.transform = `translateX(${(dx * 10).toFixed(1)}px)`;
  });

  // drag the row sideways with a mouse or a finger; vertical swipes still scroll the page
  let drag = null, dragged = false;
  fan.addEventListener('dragstart', (e) => e.preventDefault());
  fan.addEventListener('pointerdown', (e) => {
    if (e.button || e.target.closest('[data-fan-deal]')) return;
    drag = { id: e.pointerId, x0: e.clientX, p0: pan, x: e.clientX, t: e.timeStamp, v: 0, on: false };
  });
  fan.addEventListener('pointermove', (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    if (!e.buttons) { drag = null; return; }
    const dx = e.clientX - drag.x0;
    if (!drag.on) {
      if (Math.abs(dx) < 6) return;
      drag.on = true; up = null;
      fan.setPointerCapture(e.pointerId);
      fan.classList.add('is-drag');
    }
    const dt = e.timeStamp - drag.t;
    if (dt > 0) drag.v = (e.clientX - drag.x) / dt;
    drag.x = e.clientX; drag.t = e.timeStamp;
    pan = drag.p0 + dx;
    layout();
  });
  const release = (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const d = drag; drag = null;
    if (!d.on) return;
    dragged = true; setTimeout(() => { dragged = false; }, 0);
    fan.classList.remove('is-drag');
    // a flick carries on a little, then the nearest card settles in the middle
    // capped well under half the loop, or the cards would take the short way round, backwards
    const { T } = place(), fling = T / 4;
    if (e.timeStamp - d.t < 80) pan += Math.max(-fling, Math.min(fling, d.v * 220));
    const xs = place().spots.map((s) => s.x);
    pan -= xs.reduce((a, b) => (Math.abs(b) < Math.abs(a) ? b : a));
    layout();
  };
  fan.addEventListener('pointerup', release);
  fan.addEventListener('pointercancel', release);
  fan.addEventListener('click', (e) => { if (dragged) { e.preventDefault(); e.stopPropagation(); } }, true);

  // a card opens its theme in the gallery below (a modified click still opens the page itself)
  hand.addEventListener('click', (e) => {
    const c = e.target.closest('.card'); if (!c || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
    const link = document.querySelector(`.th__link[data-slug="${c.dataset.slug}"]`);
    if (!link) return;
    e.preventDefault(); link.click();
  });

  // deal again: nine themes not on the table; the colour bar flips to the new palettes
  let busy = false;
  const btn = fan.querySelector('[data-fan-deal]');
  btn.addEventListener('click', async () => {
    if (busy) return; busy = true; btn.setAttribute('aria-busy', 'true');
    const mix = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = (Math.random() * (i + 1)) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
    const dk = mix(pool), ph = mix(pool);
    let di = 0, pi = 0;
    const next = row.map((c) => (c.dataset.kind === 'desk' ? { ...dk[di++ % dk.length], kind: 'desk' } : { ...ph[pi++ % ph.length], kind: 'phone' }));
    const imgs = next.map((p) => { const im = new Image(); im.src = `/v2/assets/work/${p.kind}/${p.slug}.webp`; return im; });
    up = null;
    row.forEach((c, k) => { c.style.transitionDelay = reduce ? '0ms' : `${(mid - Math.abs(k - mid)) * 30}ms`; });
    gather();
    chips.forEach((ch, k) => { ch.style.transitionDelay = reduce ? '0ms' : `${k * 30}ms`; ch.classList.add('is-flip'); });
    await Promise.all([...imgs.map((im) => (im.decode ? im.decode().catch(() => {}) : null)), new Promise((r) => setTimeout(r, reduce ? 0 : 560))]);
    row.forEach((c, k) => {
      const p = next[k];
      c.dataset.slug = p.slug; c.href = p.url;
      const img = c.querySelector('img'); img.src = imgs[k].src;
      img.alt = p.name;
      c.querySelector('.card__name').textContent = p.name;
      const ch = chips[k], pal = (bySlug[p.slug] || {}).p;
      if (ch && pal) { ch.style.setProperty('--p', pal[0]); ch.style.setProperty('--n', pal[1]); ch.style.setProperty('--a', pal[2]); }
    });
    deal(0);
    chips.forEach((ch, k) => { ch.style.transitionDelay = reduce ? '0ms' : `${300 + k * 45}ms`; ch.classList.remove('is-flip'); });
    setTimeout(() => { busy = false; btn.removeAttribute('aria-busy'); chips.forEach((ch) => { ch.style.transitionDelay = ''; }); }, 1000);
  });
})();
