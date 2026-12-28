import { headers } from "next/headers";

/**
 * The home page's opening: old photos and the letter's words drift in, faded and out
 * of order, then settle where they belong. It plays on someone's first visit only.
 * Add ?replay to the address to see it again; a click or key press skips it.
 *
 * It runs as the page is read in, before anything is drawn, so the letter never
 * flashes up first. The letter itself is ordinary HTML: with no JavaScript, reduced
 * motion or a search engine, it is simply there.
 */
const SCRIPT = `(() => {
  const replay = location.search.includes("replay");
  if (location.pathname !== "/" || /bot|crawl|spider/i.test(navigator.userAgent)) return;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  try {
    if (localStorage.getItem("remembered") && !replay) return;
    localStorage.setItem("remembered", "1");
  } catch { return; }

  const W = innerWidth, H = innerHeight, stage = document.getElementById("memories");
  const between = (a, b) => a + (b - a) * Math.random();
  const running = [];
  const animate = (el, frames, delay, duration) => {
    const animation = el.animate(frames, { delay, duration, easing: "ease", fill: "both" });
    animation.pause();
    running.push(animation);
  };

  const words = [...document.querySelectorAll("main .word")].map((el) => [el, el.getBoundingClientRect()]);
  for (const [el, box] of words) {
    const x = between(W * 0.03, W * 0.97 - box.width) - box.left;
    const y = between(H * 0.05, H * 0.92) - box.top;
    animate(el, [
      { translate: x + "px " + y + "px", opacity: 0, filter: "blur(5px)" },
      { translate: x * 0.93 + "px " + y * 0.93 + "px", opacity: 0.42, filter: "blur(1.2px)", offset: 0.45, easing: "cubic-bezier(.65,0,.25,1)" },
      { translate: "0 0", opacity: 1, filter: "blur(0)" },
    ], between(0, 260), 2250);
  }
  animate(document.querySelector("figure img"), [
    { opacity: 0, filter: "sepia(1) blur(12px)" }, { opacity: 1, filter: "sepia(0) blur(0)" },
  ], 1650, 900);
  animate(document.querySelector("footer"), [{ opacity: 0 }, { opacity: 1 }], 2100, 500);

  const spots = { "street-selfie": [17, 24], team: [46, 17], "night-walk": [83, 25], "sticker-desk": [20, 76], "to-do-board": [52, 80], "whiteboard-plan": [82, 77] };
  const photos = Object.entries(spots).map(([name, [x, y]], i) => {
    const img = new Image();
    img.src = "/remember/" + name + ".webp";
    img.alt = "";
    Object.assign(img.style, { position: "absolute", left: x + "%", top: y + "%", height: between(0.26, 0.36) * Math.min(H, W * 0.8) + "px" });
    stage.append(img);
    const at = "translate(-50%, -50%) rotate(" + between(-7, 7) + "deg) scale(";
    animate(img, [
      { opacity: 0, filter: "sepia(1) blur(14px)", transform: at + "0.94)" },
      { opacity: 0.62, filter: "sepia(.75) blur(1.5px)", transform: at + "1)", offset: 0.45 },
      { opacity: 0.5, filter: "sepia(.8) blur(2px)", transform: at + "1.02)", offset: 0.6 },
      { opacity: 0, filter: "sepia(1) blur(16px)", transform: at + "1.08)" },
    ], i * 110, 2000);
    return img.decode().catch(() => {});
  });

  let over = false;
  const end = () => {
    if (over) return;
    over = true;
    running.forEach((animation) => animation.cancel());
    stage.replaceChildren();
    removeEventListener("pointerdown", end);
    removeEventListener("keydown", end);
  };
  addEventListener("pointerdown", end);
  addEventListener("keydown", end);
  // a slow connection waits for the photos only briefly
  Promise.race([Promise.all(photos), new Promise((done) => setTimeout(done, 600))]).then(() => {
    if (over) return;
    running.forEach((animation) => animation.play());
    Promise.all(running.map((animation) => animation.finished)).then(end, () => {});
  });
})()`;

export async function Remembering() {
  const nonce = (await headers()).get("x-nonce") ?? undefined;
  return (
    <>
      {/* the script fills this, so React is told to leave its contents alone */}
      <div
        id="memories"
        aria-hidden
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: "" }}
      />
      <script
        nonce={nonce}
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: SCRIPT }}
      />
    </>
  );
}
