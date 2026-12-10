// Loads the app's `trails` collection from Cloud Firestore (REST, no SDK) and
// turns each document into the shape the landing page draws.
//
// The web config below is the app's public Firebase web config
// (lib/firebase_options.dart). Reading needs a Firestore rule that allows
// public reads of /trails; if that read fails, /trails.json (an exported
// snapshot, if present) is used instead.

import { DIFFICULTY_COLORS } from '../utils/geo';

const PROJECT_ID = 'vereda-fcc52';
const API_KEY = 'AIzaSyDCO36jpbNJHNSBVA2wMU30bzA5k4pdFac';
const BASE = `https://firestore.googleapis.com/v1/projects/${PROJECT_ID}/databases/(default)/documents`;

/** Firestore REST typed value -> plain JS. */
export function fromValue(v) {
  if (!v || typeof v !== 'object') return v;
  if ('stringValue' in v) return v.stringValue;
  if ('integerValue' in v) return Number(v.integerValue);
  if ('doubleValue' in v) return v.doubleValue;
  if ('booleanValue' in v) return v.booleanValue;
  if ('nullValue' in v) return null;
  if ('timestampValue' in v) return v.timestampValue;
  if ('geoPointValue' in v) return { lat: v.geoPointValue.latitude ?? 0, lng: v.geoPointValue.longitude ?? 0 };
  if ('arrayValue' in v) return (v.arrayValue.values || []).map(fromValue);
  if ('mapValue' in v) return fromFields(v.mapValue.fields || {});
  if ('referenceValue' in v) return v.referenceValue;
  return null;
}

function fromFields(fields) {
  const out = {};
  Object.entries(fields).forEach(([k, val]) => {
    out[k] = fromValue(val);
  });
  return out;
}

const num = (x) => {
  if (typeof x === 'number') return x;
  const n = parseFloat(String(x ?? '').replace(/[^0-9.]/g, ''));
  return Number.isFinite(n) ? n : null;
};

/** routeCoordinates may hold {lat,lng} maps, GeoPoints or [lng, lat] pairs (same as the app). */
function coordsFrom(raw) {
  if (!Array.isArray(raw)) return [];
  return raw
    .map((p) => {
      if (Array.isArray(p) && p.length >= 2) return [Number(p[0]), Number(p[1])];
      if (p && typeof p === 'object') {
        const lat = num(p.lat ?? p.latitude);
        const lng = num(p.lng ?? p.lon ?? p.longitude);
        if (lat != null && lng != null) return [lng, lat];
      }
      return null;
    })
    .filter((p) => p && Number.isFinite(p[0]) && Number.isFinite(p[1]));
}

/** Parse <trkpt>/<rtept> from a GPX file into [lng, lat] plus elevations. */
export function parseGpx(xml) {
  const doc = new DOMParser().parseFromString(xml, 'application/xml');
  let pts = [...doc.getElementsByTagName('trkpt')];
  if (!pts.length) pts = [...doc.getElementsByTagName('rtept')];
  const line = [];
  const ele = [];
  pts.forEach((p) => {
    const lat = parseFloat(p.getAttribute('lat'));
    const lon = parseFloat(p.getAttribute('lon'));
    if (!Number.isFinite(lat) || !Number.isFinite(lon)) return;
    line.push([lon, lat]);
    const e = p.getElementsByTagName('ele')[0];
    ele.push(e ? parseFloat(e.textContent) : NaN);
  });
  return { line, ele: ele.every(Number.isFinite) ? ele : null };
}

function haversineKm(a, b) {
  const R = 6371;
  const toRad = (d) => (d * Math.PI) / 180;
  const dLat = toRad(b[1] - a[1]);
  const dLng = toRad(b[0] - a[0]);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(a[1])) * Math.cos(toRad(b[1])) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

export function lineLengthKm(line) {
  let d = 0;
  for (let i = 1; i < line.length; i++) d += haversineKm(line[i - 1], line[i]);
  return d;
}

/** Thin a long GPS line to at most `max` points (keeps the ends). */
function thin(arr, max) {
  if (arr.length <= max) return arr;
  const step = (arr.length - 1) / (max - 1);
  return Array.from({ length: max }, (_, i) => arr[Math.round(i * step)]);
}

async function fetchGpx(url) {
  try {
    const res = await fetch(url);
    if (!res.ok) return null;
    return parseGpx(await res.text());
  } catch (e) {
    return null;
  }
}

async function toTrail(id, d) {
  let line = coordsFrom(d.routeCoordinates);
  let ele = null;
  if (line.length < 2 && d.gpxUrl) {
    const gpx = await fetchGpx(d.gpxUrl);
    if (gpx) {
      line = gpx.line;
      ele = gpx.ele;
    }
  } else if (d.gpxUrl) {
    // Route came from routeCoordinates; still try the GPX for elevations.
    const gpx = await fetchGpx(d.gpxUrl);
    if (gpx && gpx.ele) ele = gpx.ele;
  }
  if (line.length < 2) return null;

  const difficulty = ['Easy', 'Moderate', 'Hard'].find((x) => x.toLowerCase() === String(d.difficulty || '').toLowerCase()) || 'Moderate';
  const distanceKm = num(d.distanceKm) ?? num(d.distance) ?? lineLengthKm(line);
  const profile = ele && ele.length >= 2 ? thin(ele, 64) : null;
  const gainFromProfile = ele
    ? ele.reduce((g, e, i) => (i && e > ele[i - 1] ? g + (e - ele[i - 1]) : g), 0)
    : null;
  const elevationM = num(d.elevationGainMeters) ?? num(d.elevation) ?? (gainFromProfile != null ? Math.round(gainFromProfile) : null);

  return {
    id,
    name: d.name || d.title || 'Trail',
    location: d.location || '',
    category: d.category || '',
    difficulty,
    color: DIFFICULTY_COLORS[difficulty],
    distanceKm: distanceKm ?? 0,
    elevationM: elevationM ?? 0,
    estTime: d.estimatedTime || '--',
    description: d.description || '',
    imageUrls: Array.isArray(d.imageUrls) ? d.imageUrls.filter((u) => typeof u === 'string' && u) : [],
    hasExitLoop: Boolean(d.exitGpxUrl),
    line: thin(line, 600),
    profile,
    tempC: null,
    condition: '',
  };
}

async function fetchFirestoreDocs() {
  const docs = [];
  let pageToken = '';
  for (let page = 0; page < 10; page++) {
    const url = `${BASE}/trails?pageSize=300&key=${API_KEY}${pageToken ? `&pageToken=${encodeURIComponent(pageToken)}` : ''}`;
    const res = await fetch(url);
    if (!res.ok) throw new Error(`Firestore ${res.status}`);
    const json = await res.json();
    (json.documents || []).forEach((doc) => {
      docs.push({ id: doc.name.split('/').pop(), data: fromFields(doc.fields || {}) });
    });
    if (!json.nextPageToken) break;
    pageToken = json.nextPageToken;
  }
  return docs;
}

async function fetchSnapshotDocs() {
  const res = await fetch('/trails.json');
  if (!res.ok) throw new Error('no snapshot');
  const json = await res.json();
  // Accept either [{id, ...fields}] or {id: fields}.
  const list = Array.isArray(json) ? json : Object.entries(json).map(([id, v]) => ({ id, ...v }));
  return list.map(({ id, ...data }) => ({ id: id || data.name, data }));
}

// Open-Meteo WMO weather codes -> the condition words the app's icons use.
function conditionFromCode(code) {
  if (code == null) return '';
  if (code === 0 || code === 1) return 'Clear';
  if (code <= 3) return 'Clouds';
  if (code <= 48) return 'Fog';
  if (code <= 67 || (code >= 80 && code <= 82)) return 'Rain';
  if (code <= 77) return 'Snow';
  return 'Thunderstorm';
}

/** Current temperature at every trailhead in one Open-Meteo call (free, no key). */
export async function addWeather(trails) {
  if (!trails.length) return trails;
  const lats = trails.map((t) => t.line[0][1].toFixed(4)).join(',');
  const lngs = trails.map((t) => t.line[0][0].toFixed(4)).join(',');
  try {
    const res = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${lats}&longitude=${lngs}&current=temperature_2m,weather_code&timezone=auto`
    );
    if (!res.ok) return trails;
    const json = await res.json();
    const arr = Array.isArray(json) ? json : [json];
    return trails.map((t, i) => ({
      ...t,
      tempC: arr[i]?.current?.temperature_2m ?? null,
      condition: conditionFromCode(arr[i]?.current?.weather_code),
    }));
  } catch (e) {
    return trails;
  }
}

/** Returns { trails, source } where source is 'firestore' | 'snapshot'. Throws if neither works. */
export async function loadTrails() {
  let docs;
  let source = 'firestore';
  try {
    docs = await fetchFirestoreDocs();
  } catch (e) {
    docs = await fetchSnapshotDocs();
    source = 'snapshot';
  }
  const trails = (await Promise.all(docs.map((d) => toTrail(d.id, d.data)))).filter(Boolean);
  trails.sort((a, b) => a.name.localeCompare(b.name));
  return { trails, source };
}
