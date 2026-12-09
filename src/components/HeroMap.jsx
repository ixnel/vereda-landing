import React, { useEffect, useRef, useState } from 'react';
import maplibregl from 'maplibre-gl';
import { buildStyle, prefersReducedMotion } from '../utils/mapStyle';
import { TRAILS, trailFeature, featureCollection, addTrailLayers, pointFeature, pointAlong, sliceLine } from '../utils/trails';
import { ZAMBOANGA_CENTER } from '../data/veredaData';
import { APP } from '../utils/appTheme';

/**
 * Non-interactive cinematic backdrop: starts on the globe, flies into
 * Zamboanga City in 3D terrain, draws the trails, then slowly orbits while a
 * "hiker" dot walks the featured route.
 */
export default function HeroMap({ onReady }) {
  const containerRef = useRef(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const reduced = prefersReducedMotion();
    let map;
    try {
      map = new maplibregl.Map({
        container: containerRef.current,
        style: buildStyle({ base: 'Satellite', globe: !reduced }),
        center: reduced ? [ZAMBOANGA_CENTER.lng, ZAMBOANGA_CENTER.lat] : [118, 9],
        zoom: reduced ? 12 : 1.6,
        pitch: reduced ? 58 : 0,
        bearing: reduced ? -24 : 0,
        interactive: false,
        attributionControl: { compact: true },
        fadeDuration: 0,
      });
    } catch (err) {
      setFailed(true);
      return undefined;
    }

    let raf = 0;
    let visible = true;
    let cancelled = false;
    const featured = TRAILS[0];

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    io.observe(containerRef.current);

    let didSetup = false;
    const setup = () => {
      if (didSetup) return;
      didSetup = true;
      map.setTerrain({ source: 'dem', exaggeration: 1.6 });
      // Hillshade under the imagery: a fallback relief while satellite tiles stream in.
      map.setLayoutProperty('hillshade', 'visibility', 'visible');
      map.moveLayer('hillshade', 'base-satellite');
      map.addSource('hero-trails', {
        type: 'geojson',
        data: featureCollection(TRAILS.map((t) => trailFeature(t, [t.line[0], t.line[0]]))),
      });
      addTrailLayers(map, 'hero-trails', { width: 3, glow: 12 });
      // The hiker's recorded track, in the app's blue.
      map.addSource('hiker-track', { type: 'geojson', data: featureCollection([]) });
      addTrailLayers(map, 'hiker-track', { width: 3.5, core: APP.track, casing: APP.trackCasing });
      map.addSource('hiker', { type: 'geojson', data: pointFeature(featured.line[0]) });
      map.addLayer({
        id: 'hiker-halo',
        type: 'circle',
        source: 'hiker',
        paint: { 'circle-radius': 18, 'circle-color': '#4AA1EB', 'circle-opacity': 0.25 },
      });
      map.addLayer({
        id: 'hiker',
        type: 'circle',
        source: 'hiker',
        paint: {
          'circle-radius': 7,
          'circle-color': '#4AA1EB',
          'circle-stroke-color': '#ffffff',
          'circle-stroke-width': 3,
        },
      });
      onReady?.();

      const drawTrails = () => {
        const start = performance.now();
        const step = (now) => {
          if (cancelled) return;
          const t = Math.min((now - start) / 2600, 1);
          const eased = 1 - Math.pow(1 - t, 3);
          map.getSource('hero-trails')?.setData(
            featureCollection(TRAILS.map((tr) => trailFeature(tr, sliceLine(tr.line, eased))))
          );
          if (t < 1) raf = requestAnimationFrame(step);
          else orbit();
        };
        raf = requestAnimationFrame(step);
      };

      const orbit = () => {
        let last = performance.now();
        const walkStart = last;
        const loop = (now) => {
          if (cancelled) return;
          const dt = Math.min(now - last, 64);
          last = now;
          if (visible) {
            if (!reduced) map.setBearing(map.getBearing() + dt * 0.0025);
            const walk = ((now - walkStart) / 14000) % 1;
            map.getSource('hiker')?.setData(pointFeature(pointAlong(featured.line, walk)));
            map.getSource('hiker-track')?.setData(featureCollection([trailFeature(featured, sliceLine(featured.line, walk))]));
          }
          raf = requestAnimationFrame(loop);
        };
        raf = requestAnimationFrame(loop);
      };

      if (reduced) {
        map.getSource('hero-trails').setData(featureCollection(TRAILS.map((t) => trailFeature(t))));
        orbit();
        return;
      }

      map.flyTo({
        center: [122.084, 6.976],
        zoom: 13.1,
        pitch: 64,
        bearing: -28,
        duration: 6500,
        curve: 1.5,
        // Keep the trails clear of the headline on wide screens.
        padding: { left: window.innerWidth >= 1024 ? Math.round(window.innerWidth * 0.42) : 0, top: 0, right: 0, bottom: 0 },
        essential: true,
      });
      map.once('moveend', drawTrails);
    };
    map.once('style.load', setup);
    map.once('load', setup);

    map.on('error', () => {
      /* tile errors are non-fatal; keep the backdrop running */
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      io.disconnect();
      map.remove();
    };
  }, [onReady]);

  if (failed) {
    return (
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_40%,#2b3a22_0%,#121212_65%)]" aria-hidden="true" />
    );
  }

  return <div ref={containerRef} className="absolute inset-0" aria-hidden="true" />;
}
