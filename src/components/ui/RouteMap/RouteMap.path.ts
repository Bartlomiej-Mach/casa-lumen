export type Point = readonly [x: number, y: number];

/** SVG path of a smooth line through the points. It is level at every peak and valley. */
export function getPath(points: Point[]) {
  const slopes = points.slice(1).map(([x, y], i) => {
    const [px, py] = points[i]!;
    return (y - py) / (x - px);
  });
  const tangents = points.map((_, i) => {
    const before = slopes[i - 1] ?? slopes[i]!;
    const after = slopes[i] ?? before;
    return before * after <= 0 ? 0 : (2 * before * after) / (before + after);
  });

  return points.slice(1).reduce(
    (path, [x, y], i) => {
      const [px, py] = points[i]!;
      const third = (x - px) / 3;
      const controls = [
        [px + third, py + third * tangents[i]!],
        [x - third, y - third * tangents[i + 1]!],
        [x, y],
      ];
      return `${path}C${controls.map((pair) => pair.map((n) => n.toFixed(1)).join(' ')).join(',')}`;
    },
    `M${points[0]!.join(' ')}`,
  );
}
