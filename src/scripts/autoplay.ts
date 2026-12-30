// Videos marked [data-play] run while they are on screen, unless the visitor paused them or prefers less motion.
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) document.querySelectorAll<HTMLVideoElement>('[data-play]').forEach((v) => {
  let auto = false, stopped = false;
  v.addEventListener('pause', () => { if (!auto && v.controls) stopped = true; auto = false; });
  v.addEventListener('play', () => { stopped = false; });
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting && !stopped) v.play().catch(() => {});
    else if (!e.isIntersecting && !v.paused) { auto = true; v.pause(); }
  }, { threshold: .35 }).observe(v);
});
