// Hero rays: faint curves run in from both edges and meet behind the headline and subtitle, with small squares
// travelling along them toward the copy (after explee.com's hero). Static when motion is reduced.
(() => {
  const cv = document.querySelector('[data-rays]');
  const hero = cv && cv.closest('.hero');
  const copy = hero && hero.querySelector('.hero__copy');
  if (!copy || !cv.getContext) return;
  const ctx = cv.getContext('2d');
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const css = getComputedStyle(document.documentElement);
  const LINE = css.getPropertyValue('--line-2').trim() || '#D4D4CF';
  const DOT = '#C4C4BE', HOT = css.getPropertyValue('--accent').trim() || '#FC4C02';
  let W = 0, H = 0, rays = [], raf = 0, seen = true, last = 0;

  const rnd = (a, b) => a + Math.random() * (b - a);
  const at = (r, t) => {
    const u = 1 - t, a = u * u * u, b = 3 * u * u * t, c = 3 * u * t * t, d = t * t * t;
    return [a * r.p[0] + b * r.p[2] + c * r.p[4] + d * r.p[6], a * r.p[1] + b * r.p[3] + c * r.p[5] + d * r.p[7]];
  };

  const build = () => {
    const hb = hero.getBoundingClientRect(), h1 = copy.querySelector('h1').getBoundingClientRect();
    const sub = copy.querySelector('.hero__sub').getBoundingClientRect();
    const dpr = Math.min(devicePixelRatio || 1, 2);
    W = hb.width; H = Math.min(hb.height, sub.bottom - hb.top + 260);
    cv.width = W * dpr; cv.height = H * dpr; cv.style.height = H + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const cx = W / 2, fy = (h1.top + sub.bottom) / 2 - hb.top, spread = Math.min(h1.width, W) * 0.18;
    const n = W < 640 ? 5 : 9;
    rays = [];
    for (const side of [-1, 1]) {
      for (let i = 0; i < n; i++) {
        const y0 = -H * 0.15 + (H * 1.2 * (i + rnd(0.15, 0.85))) / n;
        const x0 = side < 0 ? -10 : W + 10, ex = cx + side * rnd(0, spread), ey = fy + rnd(-0.12, 0.12) * (sub.bottom - h1.top);
        const r = {
          p: [x0, y0, x0 - side * W * rnd(0.18, 0.3), y0, ex + side * W * rnd(0.12, 0.24), ey + (y0 - ey) * rnd(0, 0.15), ex, ey],
          dots: [],
          marks: [rnd(0.12, 0.5), rnd(0.5, 0.75)].filter(() => Math.random() < 0.6),
        };
        const k = Math.random() < 0.5 ? 1 : 2;
        for (let j = 0; j < k; j++) r.dots.push({ t: Math.random(), v: rnd(0.05, 0.11), hot: Math.random() < 0.3 });
        rays.push(r);
      }
    }
  };

  // alpha over the run of a ray: full at the edge, gone by the time it reaches the copy
  const fade = (t) => (t < 0.55 ? 1 : Math.max(0, 1 - (t - 0.55) / 0.4));

  const draw = (dt) => {
    ctx.clearRect(0, 0, W, H);
    ctx.lineWidth = 1;
    for (const r of rays) {
      const g = ctx.createLinearGradient(r.p[0], r.p[1], r.p[6], r.p[7]);
      g.addColorStop(0, LINE); g.addColorStop(0.55, LINE); g.addColorStop(0.95, 'rgba(212,212,207,0)');
      ctx.strokeStyle = g;
      ctx.beginPath(); ctx.moveTo(r.p[0], r.p[1]); ctx.bezierCurveTo(r.p[2], r.p[3], r.p[4], r.p[5], r.p[6], r.p[7]); ctx.stroke();
      ctx.fillStyle = DOT;
      for (const m of r.marks) { const [x, y] = at(r, m); ctx.globalAlpha = fade(m); ctx.fillRect(x - 2, y - 2, 4, 4); }
      for (const d of r.dots) {
        d.t += d.v * dt;
        if (d.t > 1) { d.t -= 1; d.hot = Math.random() < 0.3; }
        const [x, y] = at(r, d.t), s = d.hot ? 5 : 4;
        ctx.globalAlpha = fade(d.t) * Math.min(1, d.t * 8);
        ctx.fillStyle = d.hot ? HOT : DOT;
        ctx.fillRect(x - s / 2, y - s / 2, s, s);
      }
      ctx.globalAlpha = 1;
    }
  };

  const tick = (now) => {
    const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
    last = now; draw(dt);
    raf = requestAnimationFrame(tick);
  };
  const stop = () => { cancelAnimationFrame(raf); raf = 0; last = 0; };
  const go = () => {
    stop();
    if (still.matches) { draw(0); return; }
    if (seen && !document.hidden) raf = requestAnimationFrame(tick);
  };

  build(); go();
  cv.classList.add('is-on');
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; go(); }).observe(cv);
  document.addEventListener('visibilitychange', go);
  still.addEventListener?.('change', go);
  let rt = 0, lastW = W;
  new ResizeObserver(() => {
    clearTimeout(rt);
    rt = setTimeout(() => { const w = hero.getBoundingClientRect().width; if (Math.abs(w - lastW) < 1 && rays.length) return; lastW = w; build(); go(); }, 120);
  }).observe(hero);
  document.fonts?.ready.then(() => { build(); go(); });
})();
