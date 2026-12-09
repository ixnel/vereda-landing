import React, { useEffect, useRef, useState } from 'react';
import maplibregl from 'maplibre-gl';
import { Plus, Minus, Locate, Layers } from 'lucide-react';
import { buildStyle, setBaseStyle, enableTerrain, MAP_STYLES, prefersReducedMotion } from '../utils/mapStyle';
import { TRAILS, trailFeature, featureCollection, addTrailLayers, sliceLine } from '../utils/trails';
import { boundsOf } from '../utils/geo';
import { ZAMBOANGA_CENTER } from '../data/veredaData';

const ALL_BOUNDS = boundsOf(TRAILS.flatMap((t) => t.line));

export default function ExplorerMap({ visibleIds, selectedId, onSelect, children }) {
  const containerRef = useRef(null);
  const mapRef = useRef(null);
  const markersRef = useRef({});
  const drawRaf = useRef(0);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const [base, setBase] = useState('Standard');
  const [is3D, setIs3D] = useState(true);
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
      map.addSource('all-trails', {
        type: 'geojson',
        data: featureCollection(TRAILS.map((t) => trailFeature(t))),
      });
      map.addLayer({
        id: 'all-trails-line',
        type: 'line',
        source: 'all-trails',
        layout: { 'line-cap': 'round', 'line-join': 'round' },
        paint: { 'line-color': ['get', 'color'], 'line-width': 3, 'line-opacity': 0.45, 'line-dasharray': [1.5, 1.5] },
      });
      map.addSource('active-trail', { type: 'geojson', data: featureCollection([]) });
      addTrailLayers(map, 'active-trail', { width: 5, glow: 18 });

      map.on('click', 'all-trails-line', (e) => onSelectRef.current?.(e.features[0].properties.id));
      map.on('mouseenter', 'all-trails-line', () => (map.getCanvas().style.cursor = 'pointer'));
      map.on('mouseleave', 'all-trails-line', () => (map.getCanvas().style.cursor = ''));

      TRAILS.forEach((t) => {
        const el = document.createElement('button');
        el.type = 'button';
        el.className = 'trail-marker';
        el.style.setProperty('--c', t.color);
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

  // Filter visible trails.
  useEffect(() => {
    const map = mapRef.current;
    if (!loaded || !map) return;
    map.setFilter('all-trails-line', ['in', ['get', 'id'], ['literal', visibleIds]]);
    Object.entries(markersRef.current).forEach(([id, { el }]) => {
      el.style.display = visibleIds.includes(id) ? '' : 'none';
    });
  }, [visibleIds, loaded]);

  // Select a trail: fly to it and draw the route.
  useEffect(() => {
    const map = mapRef.current;
    if (!loaded || !map) return;
    Object.entries(markersRef.current).forEach(([id, { el }]) => el.classList.toggle('active', id === selectedId));
    cancelAnimationFrame(drawRaf.current);
    const trail = TRAILS.find((t) => t.id === selectedId);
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
  }, [selectedId, loaded]);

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
    mapRef.current?.fitBounds(ALL_BOUNDS, { padding: 80, pitch: is3D ? 50 : 0, bearing: is3D ? -12 : 0, duration: 1600 });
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

      <div className="absolute top-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
        <div className="pointer-events-auto glass rounded-full p-1 flex items-center gap-1">
          <Layers className="h-3.5 w-3.5 text-neutral-400 ml-2 mr-0.5" />
          {MAP_STYLES.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => changeBase(s)}
              className={`relative rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                base === s ? 'bg-vereda-green text-white' : 'text-neutral-300 hover:text-white'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={toggle3D}
          className="pointer-events-auto glass rounded-full px-1 py-1 flex items-center text-xs font-semibold"
          aria-pressed={is3D}
        >
          <span className={`rounded-full px-3 py-1.5 transition-colors ${!is3D ? 'bg-white text-black' : 'text-neutral-300'}`}>2D</span>
          <span className={`rounded-full px-3 py-1.5 transition-colors ${is3D ? 'bg-white text-black' : 'text-neutral-300'}`}>3D</span>
        </button>
      </div>

      <div className="absolute right-4 bottom-6 hidden sm:flex flex-col gap-2">
        {[
          { icon: Plus, label: 'Zoom in', fn: () => mapRef.current?.zoomIn() },
          { icon: Minus, label: 'Zoom out', fn: () => mapRef.current?.zoomOut() },
          { icon: Locate, label: 'Show all trails', fn: resetView },
        ].map(({ icon: Icon, label, fn }) => (
          <button
            key={label}
            type="button"
            onClick={fn}
            aria-label={label}
            className="glass h-10 w-10 rounded-full flex items-center justify-center text-neutral-200 hover:text-white hover:border-vereda-lime/60 transition-colors"
          >
            <Icon className="h-4 w-4" />
          </button>
        ))}
      </div>

      {children}
    </div>
  );
}
