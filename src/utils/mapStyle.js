// MapLibre style built only from free, key-less tile sources:
//  - CARTO Dark Matter raster tiles (Standard)
//  - Esri World Imagery (Satellite) + CARTO dark labels (Hybrid)
//  - AWS Terrain Tiles (Terrarium DEM) for 3D terrain and hillshade

export const MAP_STYLES = ['Standard', 'Satellite', 'Hybrid'];

const CARTO = (layer) =>
  ['a', 'b', 'c', 'd'].map((s) => `https://${s}.basemaps.cartocdn.com/${layer}/{z}/{x}/{y}@2x.png`);

const DEM = {
  type: 'raster-dem',
  tiles: ['https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png'],
  encoding: 'terrarium',
  tileSize: 256,
  maxzoom: 14,
  attribution: 'Terrain: <a href="https://registry.opendata.aws/terrain-tiles/">Mapzen / AWS</a>',
};

export function buildStyle({ base = 'Standard', globe = false } = {}) {
  return {
    version: 8,
    projection: { type: globe ? 'globe' : 'mercator' },
    sky: {
      'sky-color': '#0d1410',
      'horizon-color': '#24301d',
      'fog-color': '#121212',
      'fog-ground-blend': 0.6,
      'horizon-fog-blend': 0.6,
      'sky-horizon-blend': 0.7,
      'atmosphere-blend': ['interpolate', ['linear'], ['zoom'], 0, 1, 6, 0.4, 10, 0],
    },
    sources: {
      carto: {
        type: 'raster',
        tiles: CARTO('dark_all'),
        tileSize: 256,
        maxzoom: 19,
        attribution:
          '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> · © <a href="https://carto.com/attributions">CARTO</a>',
      },
      esri: {
        type: 'raster',
        tiles: ['https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'],
        tileSize: 256,
        maxzoom: 18,
        attribution: 'Imagery © Esri, Maxar, Earthstar Geographics',
      },
      labels: {
        type: 'raster',
        tiles: CARTO('dark_only_labels'),
        tileSize: 256,
        maxzoom: 19,
      },
      dem: DEM,
      hillshadeDem: DEM,
    },
    layers: [
      { id: 'bg', type: 'background', paint: { 'background-color': '#121212' } },
      {
        id: 'base-standard',
        type: 'raster',
        source: 'carto',
        layout: { visibility: base === 'Standard' ? 'visible' : 'none' },
        paint: { 'raster-saturation': -0.2, 'raster-contrast': 0.08 },
      },
      {
        id: 'base-satellite',
        type: 'raster',
        source: 'esri',
        layout: { visibility: base === 'Standard' ? 'none' : 'visible' },
        paint: { 'raster-saturation': -0.15, 'raster-brightness-max': 0.85 },
      },
      {
        id: 'hillshade',
        type: 'hillshade',
        source: 'hillshadeDem',
        layout: { visibility: base === 'Standard' ? 'visible' : 'none' },
        paint: {
          'hillshade-shadow-color': '#000000',
          'hillshade-highlight-color': '#5D7A44',
          'hillshade-accent-color': '#1f2a18',
          'hillshade-exaggeration': 0.55,
        },
      },
      {
        id: 'base-labels',
        type: 'raster',
        source: 'labels',
        layout: { visibility: base === 'Hybrid' ? 'visible' : 'none' },
      },
    ],
  };
}

export function setBaseStyle(map, base) {
  const vis = (on) => (on ? 'visible' : 'none');
  map.setLayoutProperty('base-standard', 'visibility', vis(base === 'Standard'));
  map.setLayoutProperty('hillshade', 'visibility', vis(base === 'Standard'));
  map.setLayoutProperty('base-satellite', 'visibility', vis(base !== 'Standard'));
  map.setLayoutProperty('base-labels', 'visibility', vis(base === 'Hybrid'));
}

export function enableTerrain(map, on, exaggeration = 1.5) {
  map.setTerrain(on ? { source: 'dem', exaggeration } : null);
}

export function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}
