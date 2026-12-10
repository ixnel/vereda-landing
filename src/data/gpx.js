// GPX helpers with no browser APIs, so they run both in the page and in
// scripts/sync-trail-routes.mjs (Node).

/** Parse <trkpt>/<rtept> from a GPX file into [lng, lat] plus elevations. */
export function parseGpx(xml) {
  const text = String(xml || '');
  const re = /<(trkpt|rtept)\b([^>]*?)(\/>|>([\s\S]*?)<\/\1\s*>)/g;
  const trk = [];
  const rte = [];
  let m;
  while ((m = re.exec(text))) {
    const attrs = m[2];
    const lat = parseFloat((attrs.match(/\blat\s*=\s*["']([^"']+)["']/) || [])[1]);
    const lon = parseFloat((attrs.match(/\blon\s*=\s*["']([^"']+)["']/) || [])[1]);
    if (!Number.isFinite(lat) || !Number.isFinite(lon)) continue;
    const eleMatch = (m[4] || '').match(/<ele>\s*([^<]+?)\s*<\/ele>/);
    (m[1] === 'trkpt' ? trk : rte).push({ p: [lon, lat], e: eleMatch ? parseFloat(eleMatch[1]) : NaN });
  }
  const pts = trk.length ? trk : rte;
  const line = pts.map((x) => x.p);
  const ele = pts.map((x) => x.e);
  return { line, ele: ele.length && ele.every(Number.isFinite) ? ele : null };
}

/** Thin a long array to at most `max` items (keeps the ends). */
export function thin(arr, max) {
  if (!arr || arr.length <= max) return arr;
  const step = (arr.length - 1) / (max - 1);
  return Array.from({ length: max }, (_, i) => arr[Math.round(i * step)]);
}

/** Total climb in metres from a list of elevations. */
export function gainOf(ele) {
  if (!ele) return null;
  return ele.reduce((g, e, i) => (i && e > ele[i - 1] ? g + (e - ele[i - 1]) : g), 0);
}
