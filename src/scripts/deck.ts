// The home page in two solid steps: 0 the line and the picture, 1 the whole story. One scroll, swipe or key press is one step,
// however hard it was. The step is on .open as data-step; the CSS does the moving. Without this script it just scrolls.
const deck = document.querySelector<HTMLElement>('.open')!, story = deck.querySelector<HTMLElement>('.story')!;
let step = 0, rest = 0; // rest: no new step before this time
const go = (to: number) => {
  to = Math.max(0, Math.min(1, to));
  if (to === step) return;
  rest = performance.now() + 1100;
  step = to; deck.dataset.step = String(to); story.classList.toggle('on', !!to); if (!to) story.scrollTop = 0;
};
// A screen too small for the text (or a zoomed one) scrolls inside first.
const more = (way: number) => !!step && story.matches('.tall') && (way > 0 ? story.scrollTop + story.clientHeight < story.scrollHeight - 2 : story.scrollTop > 2);
const fit = () => { story.classList.toggle('tall', story.scrollHeight > story.clientHeight + 2); };
const zoomed = () => (visualViewport?.scale ?? 1) > 1.05;

// A trackpad keeps sending after the fingers lift. All of that is one push, until it pauses or clearly speeds up again.
let last = 0, size = 0, sum = 0, used = false;
addEventListener('wheel', (e) => {
  if (e.ctrlKey || zoomed()) return;
  const t = performance.now(), by = e.deltaY * (e.deltaMode ? 30 : 1), d = Math.abs(by);
  if (t - last > 160 || (used && t > rest && d > size * 1.5 + 10)) { used = false; sum = 0; }
  last = t; size = d;
  if (!used && more(Math.sign(by))) return;
  e.preventDefault(); sum += by;
  if (!used && t > rest && Math.abs(sum) >= 12) { used = true; go(step + Math.sign(sum)); }
}, { passive: false });

let y = 0, x = 0, up = false, down = false;
addEventListener('touchstart', (e) => { y = e.touches[0].clientY; x = e.touches[0].clientX; up = e.touches.length === 1 && !more(1); down = e.touches.length === 1 && !more(-1); }, { passive: true });
addEventListener('touchend', (e) => {
  const dy = y - e.changedTouches[0].clientY, dx = x - e.changedTouches[0].clientX;
  if (!zoomed() && Math.abs(dy) > 36 && Math.abs(dy) > Math.abs(dx) && (dy > 0 ? up : down)) go(step + Math.sign(dy));
}, { passive: true });

addEventListener('keydown', (e) => {
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  const way = ({ ArrowDown: 1, PageDown: 1, End: 1, ArrowUp: -1, PageUp: -1, Home: -1, ' ': e.shiftKey ? -1 : 1 } as Record<string, number>)[e.key];
  if (!way || more(way)) return;
  e.preventDefault(); if (!e.repeat) go(step + way);
});
story.addEventListener('focusin', () => go(1)); // tabbing to a link shows the story
addEventListener('resize', fit); document.fonts.ready.then(fit);
deck.dataset.step = '0'; deck.classList.add('deck'); fit();
