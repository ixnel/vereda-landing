// Build-time trail sync (runs before `npm run build`):
// - public/trails.json: a copy of the Firestore `trails` collection. The page
//   loads Firestore live and falls back to this copy if the read fails (for
//   example if the public-read rule for /trails is ever reset).
// - public/trail-routes.json: each trail's GPX route, because the browser
//   can't read Firebase Storage directly (the bucket sends no CORS headers).
// If Firestore or the network is unavailable, the existing files are kept.
import { readFile, writeFile } from 'node:fs/promises';
import { parseGpx, thin, gainOf } from '../src/data/gpx.js';
import { fromFields } from '../src/data/firestoreValues.js';

const PROJECT_ID = 'vereda-fcc52';
const API_KEY = 'AIzaSyDCO36jpbNJHNSBVA2wMU30bzA5k4pdFac';
const BASE = `https://firestore.googleapis.com/v1/projects/${PROJECT_ID}/databases/(default)/documents`;
const OUT = new URL('../public/trail-routes.json', import.meta.url);
const SNAPSHOT = new URL('../public/trails.json', import.meta.url);

const round = (n, d) => Math.round(n * 10 ** d) / 10 ** d;

async function listTrails() {
  const docs = [];
  let pageToken = '';
  for (let page = 0; page < 10; page++) {
    const res = await fetch(`${BASE}/trails?pageSize=300&key=${API_KEY}${pageToken ? `&pageToken=${encodeURIComponent(pageToken)}` : ''}`);
    if (!res.ok) throw new Error(`Firestore answered ${res.status}`);
    const json = await res.json();
    for (const doc of json.documents || []) {
      const data = fromFields(doc.fields || {});
      docs.push({ id: doc.name.split('/').pop(), gpxUrl: data.gpxUrl, data });
    }
    if (!json.nextPageToken) break;
    pageToken = json.nextPageToken;
  }
  return docs;
}

async function main() {
  let previous = {};
  try {
    previous = JSON.parse(await readFile(OUT, 'utf8'));
  } catch {}

  const trails = await listTrails();
  if (trails.length) {
    await writeFile(SNAPSHOT, JSON.stringify(trails.map((t) => ({ id: t.id, ...t.data })), null, 1) + '\n');
    console.log(`Saved ${trails.length} trails to public/trails.json`);
  }
  const routes = {};
  for (const t of trails) {
    if (!t.gpxUrl) continue;
    try {
      const res = await fetch(t.gpxUrl);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const { line, ele } = parseGpx(await res.text());
      if (line.length < 2) throw new Error('no track points');
      routes[t.id] = {
        line: thin(line, 600).map(([lng, lat]) => [round(lng, 5), round(lat, 5)]),
        profile: ele ? thin(ele, 64).map((e) => round(e, 1)) : null,
        gainM: ele ? Math.round(gainOf(ele)) : null,
      };
      console.log(`  ${t.id}: ${line.length} points`);
    } catch (e) {
      if (previous[t.id]) routes[t.id] = previous[t.id];
      console.warn(`  ${t.id}: kept previous route (${e.message})`);
    }
  }
  await writeFile(OUT, JSON.stringify(routes) + '\n');
  console.log(`Saved ${Object.keys(routes).length} trail routes to public/trail-routes.json`);
}

main().catch((e) => {
  console.warn(`Trail route sync skipped (${e.message}); using the existing public/trail-routes.json`);
});
