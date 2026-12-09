// Small geometry helpers for drawing the sample trail routes on the maps.

function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hashString(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function catmullRom(p0, p1, p2, p3, t) {
  const t2 = t * t;
  const t3 = t2 * t;
  return [0, 1].map(
    (i) =>
      0.5 *
      (2 * p1[i] +
        (-p0[i] + p2[i]) * t +
        (2 * p0[i] - 5 * p1[i] + 4 * p2[i] - p3[i]) * t2 +
        (-p0[i] + 3 * p1[i] - 3 * p2[i] + p3[i]) * t3)
  );
}

/**
 * Turns a coarse [lat, lng] waypoint list into a smooth, slightly winding
 * [lng, lat] line so it reads like a real footpath on the map.
 */
export function smoothRoute(route, id = 'trail', samples = 14) {
  const rand = mulberry32(hashString(id));
  const pts = route.map(([lat, lng]) => [lng, lat]);
  const padded = [pts[0], ...pts, pts[pts.length - 1]];
  const out = [];
  for (let i = 1; i < padded.length - 2; i++) {
    for (let s = 0; s < samples; s++) {
      out.push(catmullRom(padded[i - 1], padded[i], padded[i + 1], padded[i + 2], s / samples));
    }
  }
  out.push(pts[pts.length - 1]);

  // Switchback-style wiggle, tapered at both ends so the trailhead stays put.
  const freq = 5 + rand() * 4;
  const phase = rand() * Math.PI * 2;
  const amp = 0.0011 + rand() * 0.0006;
  return out.map((p, i) => {
    if (i === 0 || i === out.length - 1) return p;
    const prev = out[i - 1];
    const next = out[i + 1];
    const dx = next[0] - prev[0];
    const dy = next[1] - prev[1];
    const len = Math.hypot(dx, dy) || 1;
    const t = i / (out.length - 1);
    const taper = Math.sin(Math.PI * t);
    const off = Math.sin(t * freq * Math.PI + phase) * amp * taper;
    return [p[0] + (-dy / len) * off, p[1] + (dx / len) * off];
  });
}

/** Synthetic elevation profile (metres) shaped from a trail's total gain. */
export function elevationProfile(id, gainM, count = 48) {
  const rand = mulberry32(hashString(id) ^ 0x9e3779b9);
  const base = 40 + rand() * 80;
  const peakAt = 0.55 + rand() * 0.3;
  const values = [];
  for (let i = 0; i < count; i++) {
    const t = i / (count - 1);
    const climb = t <= peakAt ? Math.sin((t / peakAt) * (Math.PI / 2)) : Math.cos(((t - peakAt) / (1 - peakAt)) * (Math.PI / 2)) * 0.7 + 0.3;
    const noise = (Math.sin(t * 23 + rand()) + Math.sin(t * 9.7)) * 0.03;
    values.push(Math.max(0, base + gainM * (climb + noise)));
  }
  return values;
}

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
