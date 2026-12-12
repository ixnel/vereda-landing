// Firestore REST typed values -> plain JS. No imports, so the build script can use it too.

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

export function fromFields(fields) {
  const out = {};
  Object.entries(fields).forEach(([k, val]) => {
    out[k] = fromValue(val);
  });
  return out;
}

