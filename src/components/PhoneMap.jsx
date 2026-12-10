import React, { useEffect, useRef } from 'react';
import maplibregl from 'maplibre-gl';
import { buildStyle } from '../utils/mapStyle';
import { featureCollection, trailFeature, addTrailLayers, pointFeature, pointAlong, sliceLine } from '../utils/trails';
import { boundsOf } from '../utils/geo';
import { APP } from '../utils/appTheme';

/**
 * Small non-interactive map for the phone mockups. `getState()` is read every
 * frame and returns { t, offset, mode } so the parent controls the animation.
 */
export default function PhoneMap({ trail, getState }) {
  const ref = useRef(null);
  const getStateRef = useRef(getState);
  getStateRef.current = getState;

  useEffect(() => {
    let map;
    try {
      map = new maplibregl.Map({
        container: ref.current,
        style: buildStyle({ base: 'Satellite' }),
        bounds: boundsOf(trail.line),
        fitBoundsOptions: { padding: { top: 90, bottom: 200, left: 30, right: 30 } },
        pitch: 55,
        bearing: -15,
        interactive: false,
        attributionControl: false,
        fadeDuration: 0,
      });
    } catch (e) {
      return undefined;
    }
    let raf = 0;
    let done = false;
    const setup = () => {
      if (done) return;
      done = true;
      map.setTerrain({ source: 'dem', exaggeration: 1.5 });
      map.setLayoutProperty('hillshade', 'visibility', 'visible');
      map.moveLayer('hillshade', 'base-satellite');
      map.addSource('guide', { type: 'geojson', data: featureCollection([trailFeature(trail)]) });
      addTrailLayers(map, 'guide', { width: 3 });
      map.addSource('track', { type: 'geojson', data: featureCollection([]) });
      addTrailLayers(map, 'track', { width: 3, core: APP.track, casing: APP.trackCasing });
      map.addSource('puck', { type: 'geojson', data: pointFeature(trail.line[0]) });
      map.addLayer({
        id: 'puck-ring',
        type: 'circle',
        source: 'puck',
        paint: { 'circle-radius': 14, 'circle-color': '#4AA1EB', 'circle-opacity': 0.25 },
      });
      map.addLayer({
        id: 'puck',
        type: 'circle',
        source: 'puck',
        paint: { 'circle-radius': 6, 'circle-color': '#4AA1EB', 'circle-stroke-color': '#fff', 'circle-stroke-width': 2.5 },
      });
      let lastMode = '';
      const loop = () => {
        const { t, offset = 0, mode } = getStateRef.current();
        if (mode !== lastMode) {
          lastMode = mode;
          const isPlayback = mode === 'playback';
          map.setPaintProperty('track-line', 'line-color', isPlayback ? APP.playback : APP.track);
          map.setLayoutProperty('guide-line', 'visibility', isPlayback ? 'none' : 'visible');
          map.setLayoutProperty('guide-casing', 'visibility', isPlayback ? 'none' : 'visible');
          map.setLayoutProperty('puck-ring', 'visibility', isPlayback ? 'none' : 'visible');
        }
        let p = pointAlong(trail.line, t);
        const track = sliceLine(trail.line, t);
        if (offset) {
          // Push the hiker sideways off the guide route (≈ metres → degrees).
          p = [p[0] + offset * 0.0000105, p[1] - offset * 0.000004];
          track[track.length - 1] = p;
        }
        map.getSource('puck')?.setData(pointFeature(p));
        map.getSource('track')?.setData(featureCollection([trailFeature(trail, track)]));
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
    };
    map.once('style.load', setup);
    map.once('load', setup);
    map.on('error', () => {});
    return () => {
      cancelAnimationFrame(raf);
      map.remove();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [trail.id]);

  return <div ref={ref} className="absolute inset-0 bg-[#1b2016]" />;
}
