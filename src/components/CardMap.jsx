import React, { useEffect, useRef } from 'react';
import maplibregl from 'maplibre-gl';
import { featureCollection, trailFeature, addTrailLayers } from '../utils/trails';
import { boundsOf } from '../utils/geo';

const DEM = {
  type: 'raster-dem',
  tiles: ['https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png'],
  encoding: 'terrarium',
  tileSize: 256,
  maxzoom: 14,
};

/**
 * Route preview at the top of a community hike card. The app uses Mapbox
 * Outdoors here; CARTO Voyager + hillshade is the closest free look.
 */
export default function CardMap({ trail }) {
  const ref = useRef(null);

  useEffect(() => {
    let map;
    let started = false;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || started) return;
        started = true;
        try {
          map = new maplibregl.Map({
            container: ref.current,
            style: {
              version: 8,
              sources: {
                voyager: {
                  type: 'raster',
                  tiles: ['a', 'b', 'c'].map((s) => `https://${s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}@2x.png`),
                  tileSize: 256,
                  attribution: '© OpenStreetMap · © CARTO',
                },
                dem: DEM,
              },
              layers: [
                { id: 'bg', type: 'background', paint: { 'background-color': '#e9e5d9' } },
                { id: 'base', type: 'raster', source: 'voyager' },
                {
                  id: 'shade',
                  type: 'hillshade',
                  source: 'dem',
                  paint: { 'hillshade-exaggeration': 0.35, 'hillshade-shadow-color': '#5b6b4b', 'hillshade-highlight-color': '#ffffff' },
                },
              ],
            },
            bounds: boundsOf(trail.line),
            fitBoundsOptions: { padding: { top: 56, bottom: 24, left: 30, right: 30 } },
            interactive: false,
            attributionControl: false,
            fadeDuration: 0,
          });
        } catch (e) {
          return;
        }
        const setup = () => {
          if (map.getSource('route')) return;
          map.addSource('route', { type: 'geojson', data: featureCollection([trailFeature(trail)]) });
          addTrailLayers(map, 'route', { width: 3 });
        };
        map.once('style.load', setup);
        map.once('load', setup);
        map.on('error', () => {});
      },
      { rootMargin: '200px' }
    );
    io.observe(ref.current);
    return () => {
      io.disconnect();
      map?.remove();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [trail.id]);

  return <div ref={ref} className="absolute inset-0" />;
}
