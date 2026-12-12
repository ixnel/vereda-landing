import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

// Same slope palette as the app's ElevationProfilePainter.
const SLOPE = ['#E3B567', '#D98C3A', '#C25A32', '#9C3526'];
const slopeClass = (g) => {
  const a = Math.abs(g);
  if (a < 0.05) return 0;
  if (a < 0.12) return 1;
  if (a < 0.2) return 2;
  return 3;
};

/**
 * Elevation profile drawn like the app: slope-shaded bands that fade toward
 * the baseline, a white profile line, min/max on the right, km along the bottom.
 */
export default function ElevationProfile({ values, totalKm, id: rawId = 'elev', height = 90, unitSystem = 'metric', mono = false }) {
  // SVG ids can't contain spaces (trail ids like "Lunawi Peak" do), or the mask silently breaks.
  const id = String(rawId).replace(/[^A-Za-z0-9_-]/g, '_');
  const W = 300;
  const GUTTER = 40;
  const AXIS = 14;
  const plotW = W - GUTTER;
  const plotH = height - AXIS;

  const { runs, line, max, min } = useMemo(() => {
    const mx = Math.max(...values);
    const mn = Math.min(...values);
    const x = (i) => (i / (values.length - 1)) * plotW;
    const y = (v) => 6 + (1 - (v - mn) / (mx - mn || 1)) * (plotH - 10);
    const segKm = totalKm / (values.length - 1);
    const out = [];
    for (let i = 0; i < values.length - 1; i++) {
      const c = slopeClass((values[i + 1] - values[i]) / (segKm * 1000));
      if (out.length && out[out.length - 1].c === c) out[out.length - 1].end = i + 1;
      else out.push({ c, start: i, end: i + 1 });
    }
    const runPaths = out.map((r) => {
      let d = `M${x(r.start)},${plotH}`;
      for (let i = r.start; i <= r.end; i++) d += ` L${x(i).toFixed(1)},${y(values[i]).toFixed(1)}`;
      return { c: r.c, d: `${d} L${x(r.end)},${plotH} Z` };
    });
    const l = values.map((v, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
    return { runs: runPaths, line: l, max: mx, min: mn };
  }, [values, totalKm, plotW, plotH]);

  const imp = unitSystem === 'imperial';
  const elev = (m) => `${Math.round(imp ? m * 3.28084 : m).toLocaleString()} ${imp ? 'ft' : 'm'}`;
  const dist = (km) => `${(imp ? km * 0.621371 : km).toFixed(1)} ${imp ? 'mi' : 'km'}`;
  const label = { fill: '#BDBDBD', fontSize: 10, fontWeight: 600 };

  return (
    <svg viewBox={`0 0 ${W} ${height}`} className="w-full" style={{ height }} aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-fade`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#fff" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#fff" stopOpacity="0.25" />
        </linearGradient>
        <mask id={`${id}-mask`}>
          <rect x="0" y="0" width={plotW} height={plotH} fill={`url(#${id}-fade)`} />
        </mask>
      </defs>
      <motion.g
        key={`${id}-fill`}
        mask={`url(#${id}-mask)`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.3 }}
      >
        {runs.map((r, i) => (
          <path key={i} d={r.d} fill={mono ? 'rgba(255,255,255,0.16)' : SLOPE[r.c]} />
        ))}
      </motion.g>
      <motion.path
        key={`${id}-line`}
        d={line}
        fill="none"
        stroke={mono ? 'rgba(255,255,255,0.9)' : '#fff'}
        strokeWidth={mono ? 1.5 : 2}
        strokeLinejoin="round"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
      />
      <text x={plotW + 6} y={10} style={label}>{elev(max)}</text>
      <text x={plotW + 6} y={plotH - 2} style={label}>{elev(min)}</text>
      <text x={0} y={height - 2} style={label}>{dist(0)}</text>
      <text x={plotW / 2} y={height - 2} textAnchor="middle" style={label}>{dist(totalKm / 2)}</text>
      <text x={plotW} y={height - 2} textAnchor="end" style={label}>{dist(totalKm)}</text>
    </svg>
  );
}
