export const EYES = [{ cx: 528, cy: 374, rx: 96, ry: 64, r: 41 }, { cx: 787, cy: 364, rx: 88, ry: 62, r: 41 }];
/** Where he looks when nobody is around: his side-eye. */
export const REST = { x: 1320, y: 340 };
/** Brow lines, [xLeft, yLeft, xRight, yRight] for each eye. */
export const MOODS = {
  grumpy: [[422, 322, 628, 358], [700, 360, 872, 300]],
  surprised: [[430, 282, 626, 290], [700, 292, 866, 276]],
};
type Eye = typeof EYES[number];
/** The open part of the eye: everything below the brow line, which drops as he blinks (closed: 0 to 1). */
export function lid([xl, yl, xr, yr]: number[], e: Eye, closed: number) {
  const floor = e.cy + e.ry + 8, a = yl + (floor - yl) * closed, b = yr + (floor - yr) * closed, m = (b - a) / (xr - xl);
  return `M${xl - 80},${(a - m * 80).toFixed(1)}L${xr + 80},${(b + m * 80).toFixed(1)}V${e.cy + 400}H${xl - 80}Z`;
}
/** A wedge, heavier toward the nose. */
export function brow([x1, y1, x2, y2]: number[], left: boolean) {
  const l = Math.hypot(x2 - x1, y2 - y1), nx = -(y2 - y1) / l, ny = (x2 - x1) / l, p = left ? 7 : 14, q = left ? 14 : 7;
  return `M${[[x1 + nx * p, y1 + ny * p], [x2 + nx * q, y2 + ny * q], [x2 - nx * q / 2, y2 - ny * q / 2], [x1 - nx * p / 2, y1 - ny * p / 2]].map((v) => v.map((n) => n.toFixed(1)).join()).join('L')}Z`;
}
