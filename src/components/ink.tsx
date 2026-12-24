import type { CSSProperties } from "react";

// Uneven on purpose, but fixed, so the server and browser always agree.
const LIFT = [0, -2, 1, -1, 2, 0, -3, 1, 2, -1, 0, 3, -2];
const TILT = [-1, 0.6, -0.4, 1.4, 0, -1.6, 0.8, 1.1, -0.7, 0.3, -1.2];
const SIZE = [1, 1.05, 0.97, 1.02, 0.94, 1.07, 0.99];

/** Handwriting: each word sits a little off the line. `seed` varies the wobble. */
export function Ink({ children, seed = 0 }: { children: string; seed?: number }) {
  return children.split(/(\s+)/).map((word, i) => {
    if (!word.trim()) return word && " ";
    const n = seed + i;
    const style: CSSProperties = {
      transform: `translateY(${LIFT[n % LIFT.length]}px) rotate(${TILT[n % TILT.length]}deg)`,
      fontSize: `${SIZE[n % SIZE.length]}em`,
    };
    return (
      <span key={i} className="word" style={style}>
        {word}
      </span>
    );
  });
}
