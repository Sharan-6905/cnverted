/** The pixel "memory" mark: a 7x5 grid of squares, traced from the brand artwork. Paints in currentColor. */
const CELLS: [number, number][] = [
  [6, 0],
  [3, 1], [5, 1], [6, 1],
  [1, 2], [2, 2], [4, 2], [6, 2],
  [1, 3], [3, 3],
  [0, 4], [2, 4], [6, 4],
];

export function PixelMark({ className, size = 28 }: { className?: string; size?: number }) {
  return (
    <svg
      className={className}
      viewBox="0 0 7 5"
      width={(size * 7) / 5}
      height={size}
      fill="currentColor"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {CELLS.map(([x, y]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" />
      ))}
    </svg>
  );
}
