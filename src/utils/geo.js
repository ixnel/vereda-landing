export function boundsOf(coords) {
  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  coords.forEach(([x, y]) => {
    minX = Math.min(minX, x);
    minY = Math.min(minY, y);
    maxX = Math.max(maxX, x);
    maxY = Math.max(maxY, y);
  });
  return [
    [minX, minY],
    [maxX, maxY],
  ];
}

// Same difficulty colours as the Flutter app (explore + community cards).
export const DIFFICULTY_COLORS = {
  Easy: '#6B8E4E',
  Moderate: '#B8860B',
  Hard: '#FF5252',
};
