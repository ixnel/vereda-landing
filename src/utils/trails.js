import { EXPLORE_TRAILS } from '../data/veredaData';
import { smoothRoute, elevationProfile, DIFFICULTY_COLORS } from './geo';
import { APP } from './appTheme';

export const TRAILS = EXPLORE_TRAILS.map((t) => ({
  ...t,
  line: smoothRoute(t.route, t.id),
  profile: elevationProfile(t.id, t.elevationM),
  color: DIFFICULTY_COLORS[t.difficulty],
}));

export function trailFeature(trail, coords = trail.line) {
  return {
    type: 'Feature',
    properties: { id: trail.id, color: trail.color, difficulty: trail.difficulty },
    geometry: { type: 'LineString', coordinates: coords },
  };
}

export function featureCollection(features) {
  return { type: 'FeatureCollection', features };
}

/**
 * Adds a route line styled like the app's guide route: dark green casing with
 * a bright green core (recorded tracks use the blue pair instead).
 */
export function addTrailLayers(
  map,
  sourceId,
  { width = 4, glow = 0, core = APP.guide, casing = APP.guideCasing } = {}
) {
  if (glow) {
    map.addLayer({
      id: `${sourceId}-glow`,
      type: 'line',
      source: sourceId,
      layout: { 'line-cap': 'round', 'line-join': 'round' },
      paint: { 'line-color': core, 'line-width': glow, 'line-blur': glow * 0.8, 'line-opacity': 0.45 },
    });
  }
  map.addLayer({
    id: `${sourceId}-casing`,
    type: 'line',
    source: sourceId,
    layout: { 'line-cap': 'round', 'line-join': 'round' },
    paint: { 'line-color': casing, 'line-width': width * 2 },
  });
  map.addLayer({
    id: `${sourceId}-line`,
    type: 'line',
    source: sourceId,
    layout: { 'line-cap': 'round', 'line-join': 'round' },
    paint: { 'line-color': core, 'line-width': width },
  });
}

export function pointFeature(coord) {
  return featureCollection([{ type: 'Feature', properties: {}, geometry: { type: 'Point', coordinates: coord } }]);
}

/** Interpolated position along a line, t in [0, 1]. */
export function pointAlong(line, t) {
  const f = Math.min(Math.max(t, 0), 1) * (line.length - 1);
  const i = Math.floor(f);
  const r = f - i;
  const a = line[i];
  const b = line[Math.min(i + 1, line.length - 1)];
  return [a[0] + (b[0] - a[0]) * r, a[1] + (b[1] - a[1]) * r];
}

export function sliceLine(line, t) {
  const f = Math.min(Math.max(t, 0), 1) * (line.length - 1);
  const i = Math.floor(f);
  const out = line.slice(0, i + 1);
  if (i < line.length - 1) out.push(pointAlong(line, t));
  return out.length > 1 ? out : [line[0], line[0]];
}
