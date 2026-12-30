// His eyes follow the pointer, he blinks, and a click surprises him. Runs only while he is on screen.
import { EYES, REST, MOODS, brow, lid } from './orka-shapes';
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

document.querySelectorAll<SVGSVGElement>('[data-orka]').forEach((svg) => {
  const all = (s: string) => [...svg.querySelectorAll<SVGElement>(s)];
  const pupils = all('[data-pupil]'), lids = all('[data-lid]'), brows = all('[data-brow]'), face = svg.querySelector('[data-face]')!;
  const at = EYES.map(() => ({ x: 0, y: 0 })), lines = MOODS.grumpy.map((b) => [...b]), tilt = { x: 0, y: 0 };
  let look: { x: number; y: number } | null = null, blink = 0, next = 0, boop = 0, raf = 0, last = 0;

  // kept in his own space, so scrolling past a resting cursor doesn't swing his face
  addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch' || !raf) return;
    const m = svg.getScreenCTM(); if (m) look = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse());
  }, { passive: true });
  document.documentElement.addEventListener('pointerleave', () => { look = null; });
  svg.addEventListener('click', () => { boop = performance.now() + 800; });

  function frame(now: number) {
    const dt = Math.min(64, now - last) / 16.667; last = now;
    const ease = (k: number) => (still ? 1 : 1 - (1 - k) ** dt), to = look ?? REST, shocked = now < boop;
    const mood = shocked ? MOODS.surprised : MOODS.grumpy;
    if (!next) next = now + 2000;
    if (!still && now > next) { blink = now; next = now + 2500 + Math.random() * 4000; }
    const t = (now - blink) / 170, closed = blink && t < 1 ? 1 - Math.abs(t * 2 - 1) : 0;
    EYES.forEach((e, i) => {
      const dx = to.x - e.cx, dy = to.y - e.cy, d = Math.hypot(dx, dy) || 1, reach = Math.min(1, d / 240), r = e.r * (shocked ? .72 : 1), p = at[i];
      p.x += (dx / d * (e.rx - r * .7) * reach - p.x) * ease(.22);
      p.y += (dy / d * (e.ry - r * .55) * reach - p.y) * ease(.22);
      pupils[i].setAttribute('cx', (e.cx + p.x).toFixed(1)); pupils[i].setAttribute('cy', (e.cy + p.y).toFixed(1)); pupils[i].setAttribute('r', String(r));
      lines[i].forEach((v, k) => { lines[i][k] = v + (mood[i][k] - v) * ease(.16); });
      lids[i].setAttribute('d', lid(lines[i], e, closed)); brows[i].setAttribute('d', brow(lines[i], !i));
    });
    if (!still) {
      const dx = to.x - 640, dy = to.y - 400, d = Math.hypot(dx, dy) || 1, k = Math.min(1, d / 900);
      tilt.x += (dx / d * 9 * k - tilt.x) * ease(.08); tilt.y += (dy / d * 5 * k - tilt.y) * ease(.08);
      face.setAttribute('transform', `translate(${tilt.x.toFixed(1)} ${tilt.y.toFixed(1)})`);
    }
    raf = requestAnimationFrame(frame);
  }
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting && !raf) { last = performance.now(); raf = requestAnimationFrame(frame); }
    else if (!e.isIntersecting) { cancelAnimationFrame(raf); raf = 0; }
  }).observe(svg);
});
