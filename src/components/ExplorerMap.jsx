import React, { useEffect, useRef, useState } from 'react';
import maplibregl from 'maplibre-gl';
import { motion, AnimatePresence } from 'framer-motion';
import { Icon as AppIcon, MI, MapCircleButton } from './app/AppUi';
import { APP } from '../utils/appTheme';
import { buildStyle, setBaseStyle, enableTerrain, MAP_STYLES, prefersReducedMotion } from '../utils/mapStyle';
import { trailFeature, featureCollection, addTrailLayers, sliceLine } from '../utils/trails';
import { boundsOf } from '../utils/geo';
import { ZAMBOANGA_CENTER } from '../data/veredaData';

export default function ExplorerMap({ trails, visibleIds, selectedId, onSelect, children }) {
  const containerRef = useRef(null);
  const mapRef = useRef(null);
  const markersRef = useRef({});
  const drawRaf = useRef(0);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const [base, setBase] = useState('Standard');
  const [is3D, setIs3D] = useState(true);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [trailsDrawn, setTrailsDrawn] = useState(0);
  const onSelectRef = useRef(onSelect);
  onSelectRef.current = onSelect;

  // Create the map once.
  useEffect(() => {
    let map;
    try {
      map = new maplibregl.Map({
        container: containerRef.current,
        style: buildStyle({ base: 'Standard' }),
        center: [ZAMBOANGA_CENTER.lng, ZAMBOANGA_CENTER.lat],
        zoom: 11,
        pitch: 50,
        bearing: -12,
        maxPitch: 75,
        cooperativeGestures: true,
        attributionControl: { compact: true },
      });
    } catch (err) {
      setFailed(true);
      return undefined;
    }
    mapRef.current = map;

    let didSetup = false;
    const setup = () => {
      if (didSetup) return;
      didSetup = true;
      enableTerrain(map, true);
      map.addSource('all-trails', { type: 'geojson', data: featureCollection([]) });
      map.addLayer({
        id: 'all-trails-line',
        type: 'line',
        source: 'all-trails',
        layout: { 'line-cap': 'round', 'line-join': 'round' },
        paint: { 'line-color': APP.guide, 'line-width': 3, 'line-opacity': 0.5, 'line-dasharray': [1.5, 1.5] },
      });
      map.addSource('active-trail', { type: 'geojson', data: featureCollection([]) });
      addTrailLayers(map, 'active-trail', { width: 4 });

      map.on('click', 'all-trails-line', (e) => onSelectRef.current?.(e.features[0].properties.id));
      map.on('mouseenter', 'all-trails-line', () => (map.getCanvas().style.cursor = 'pointer'));
      map.on('mouseleave', 'all-trails-line', () => (map.getCanvas().style.cursor = ''));

      setLoaded(true);
    };
    // 'style.load' fires as soon as layers can be added; 'load' waits for
    // tiles, so use whichever comes first.
    map.once('style.load', setup);
    map.once('load', setup);

    return () => {
      cancelAnimationFrame(drawRaf.current);
      map.remove();
      mapRef.current = null;
      markersRef.current = {};
    };
  }, []);

  // Draw the trails and trailhead markers once they arrive from Firebase.
  useEffect(() => {
    const map = mapRef.current;
    if (!loaded || !map) return;
    map.getSource('all-trails').setData(featureCollection(trails.map((t) => trailFeature(t))));
    Object.values(markersRef.current).forEach(({ marker }) => marker.remove());
    markersRef.current = {};
    trails.forEach((t) => {
      const el = document.createElement('button');
      el.type = 'button';
      el.className = 'trail-marker';
      el.style.setProperty('--c', APP.guide);
      el.setAttribute('aria-label', `Show ${t.name}`);
      el.innerHTML = '<span class="ring"></span><span class="dot"></span>';
      el.addEventListener('click', (ev) => {
        ev.stopPropagation();
        onSelectRef.current?.(t.id);
      });
      markersRef.current[t.id] = {
        el,
        marker: new maplibregl.Marker({ element: el }).setLngLat(t.line[0]).addTo(map),
      };
    });
    setTrailsDrawn((n) => n + 1);
  }, [trails, loaded]);

  // Filter visible trails.
  useEffect(() => {
    const map = mapRef.current;
    if (!loaded || !map) return;
    map.setFilter('all-trails-line', ['in', ['get', 'id'], ['literal', visibleIds]]);
    Object.entries(markersRef.current).forEach(([id, { el }]) => {
      el.style.display = visibleIds.includes(id) ? '' : 'none';
    });
  }, [visibleIds, loaded, trailsDrawn]);

  // Select a trail: fly to it and draw the route.
  useEffect(() => {
    const map = mapRef.current;
    if (!loaded || !map) return;
    Object.entries(markersRef.current).forEach(([id, { el }]) => el.classList.toggle('active', id === selectedId));
    cancelAnimationFrame(drawRaf.current);
    const trail = trails.find((t) => t.id === selectedId);
    const src = map.getSource('active-trail');
    if (!trail) {
      src.setData(featureCollection([]));
      return;
    }
    map.fitBounds(boundsOf(trail.line), {
      padding: { top: 90, bottom: 190, left: 60, right: 60 },
      pitch: is3D ? 60 : 0,
      bearing: is3D ? -20 : 0,
      duration: prefersReducedMotion() ? 0 : 2200,
      maxZoom: 14.2,
    });
    const start = performance.now();
    const step = (now) => {
      const t = Math.min((now - start - 600) / 1600, 1);
      if (t > 0) src.setData(featureCollection([trailFeature(trail, sliceLine(trail.line, 1 - Math.pow(1 - t, 3)))]));
      if (t < 1) drawRaf.current = requestAnimationFrame(step);
    };
    if (prefersReducedMotion()) src.setData(featureCollection([trailFeature(trail)]));
    else drawRaf.current = requestAnimationFrame(step);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedId, loaded, trailsDrawn]);

  const changeBase = (b) => {
    setBase(b);
    if (mapRef.current && loaded) setBaseStyle(mapRef.current, b);
  };

  const toggle3D = () => {
    const next = !is3D;
    setIs3D(next);
    const map = mapRef.current;
    if (!map || !loaded) return;
    enableTerrain(map, next);
    map.easeTo({ pitch: next ? 60 : 0, bearing: next ? -20 : 0, duration: 1000 });
  };

  const resetView = () => {
    if (!trails.length) return;
    mapRef.current?.fitBounds(boundsOf(trails.flatMap((t) => t.line)), { padding: 80, pitch: is3D ? 50 : 0, bearing: is3D ? -12 : 0, duration: 1600 });
  };

  return (
    <div className="relative h-[460px] sm:h-[580px] rounded-[28px] overflow-hidden border border-white/10 bg-[#161718] shadow-2xl shadow-black/50">
      {failed ? (
        <div className="absolute inset-0 flex items-center justify-center text-sm text-neutral-400 p-8 text-center">
          Your browser could not start the interactive map (WebGL is unavailable).
        </div>
      ) : (
        <div ref={containerRef} className="absolute inset-0" />
      )}

      {!loaded && !failed && (
        <div className="absolute inset-0 flex items-center justify-center bg-[#161718]">
          <div className="h-9 w-9 rounded-full border-2 border-vereda-green/30 border-t-vereda-lime animate-spin" />
        </div>
      )}

      {/* Map controls styled like the app's Navigate screen: round dark buttons on the right. */}
      <div className="absolute right-4 top-4 flex flex-col gap-3">
        <button type="button" onClick={() => setSheetOpen((v) => !v)} aria-label="Map types" aria-expanded={sheetOpen}>
          <MapCircleButton>
            <AppIcon d={MI.layers} size={22} color="#fff" />
          </MapCircleButton>
        </button>
        <button type="button" onClick={toggle3D} aria-label={is3D ? 'Switch to 2D' : 'Switch to 3D'}>
          <MapCircleButton>
            <span className="text-[13px] font-bold">{is3D ? '3D' : '2D'}</span>
          </MapCircleButton>
        </button>
        <button type="button" onClick={resetView} aria-label="Show all trails">
          <MapCircleButton>
            <AppIcon d={MI.myLocation} size={22} color="#fff" />
          </MapCircleButton>
        </button>
      </div>

      {/* "Map Types" sheet, with the same preview images as the app. */}
      <AnimatePresence>
        {sheetOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.97 }}
            transition={{ duration: 0.2 }}
            className="absolute right-[72px] top-4 w-[300px] rounded-[24px] p-4 shadow-2xl shadow-black/60"
            style={{ background: APP.card }}
          >
            <p className="text-[16px] font-bold text-white">Map Types</p>
            <div className="mt-3 grid grid-cols-3 gap-3">
              {MAP_STYLES.map((s) => (
                <button key={s} type="button" onClick={() => changeBase(s)} className="text-center">
                  <span
                    className="block overflow-hidden rounded-2xl"
                    style={{ boxShadow: base === s ? `0 0 0 3px ${APP.green}` : 'none' }}
                  >
                    <img src={`/map_${s.toLowerCase()}.jpg`} alt="" className="aspect-square w-full object-cover" />
                  </span>
                  <span className={`mt-1.5 block text-xs font-semibold ${base === s ? 'text-white' : 'text-neutral-400'}`}>{s}</span>
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {children}
    </div>
  );
}
