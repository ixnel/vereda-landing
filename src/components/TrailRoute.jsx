import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { APP } from '../utils/appTheme';

// Draws a trail's GPS route as SVG from its own coordinates: no map tiles,
// no map service, nothing to load. Colours match the app's guide route.
const W = 400;
const H = 300;
const PAD = 34;

function niceKm(km) {
  const steps = [0.1, 0.2, 0.25, 0.5, 1, 2, 2.5, 5, 10];
  return steps.reduce((best, s) => (Math.abs(s - km) < Math.abs(best - km) ? s : best), steps[0]);
}

export default function TrailRoute({ trail, className = '' }) {
  const geo = useMemo(() => {
    const line = trail?.line || [];
    if (line.length < 2) return null;
    const lat0 = (line.reduce((s, p) => s + p[1], 0) / line.length) * (Math.PI / 180);
    const kx = Math.cos(lat0);
    const xs = line.map((p) => p[0] * kx);
    const ys = line.map((p) => p[1]);
    const minX = Math.min(...xs), maxX = Math.max(...xs), minY = Math.min(...ys), maxY = Math.max(...ys);
    const spanX = maxX - minX || 1e-6, spanY = maxY - minY || 1e-6;
    const s = Math.min((W - PAD * 2) / spanX, (H - PAD * 2) / spanY);
    const ox = (W - spanX * s) / 2, oy = (H - spanY * s) / 2;
    const pts = line.map((p, i) => [ox + (xs[i] - minX) * s, oy + (maxY - ys[i]) * s]);
    const d = pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
    // Scale bar: degrees of latitude -> km (111.32 km per degree).
    const kmPerUnit = 111.32;
    const target = ((W - PAD * 2) * 0.28) / s * kmPerUnit;
    const barKm = niceKm(target);
    const barPx = (barKm / kmPerUnit) * s;
    return { d, start: pts[0], end: pts[pts.length - 1], barKm, barPx };
  }, [trail]);

  return (
    <div className={`relative overflow-hidden rounded-[24px] ${className}`} style={{ background: '#151a14' }}>
      <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid meet" aria-label={trail ? `Route of ${trail.name}` : 'Trail route'}>
        <defs>
          <pattern id="route-grid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M20 0H0V20" fill="none" stroke="rgba(255,255,255,0.045)" strokeWidth="1" />
          </pattern>
          <radialGradient id="route-glow" cx="50%" cy="45%" r="65%">
            <stop offset="0%" stopColor="rgba(93,122,68,0.28)" />
            <stop offset="100%" stopColor="rgba(93,122,68,0)" />
          </radialGradient>
          <pattern id="route-flag" width="4" height="4" patternUnits="userSpaceOnUse">
            <rect width="4" height="4" fill="#fff" />
            <rect width="2" height="2" fill="#111" />
            <rect x="2" y="2" width="2" height="2" fill="#111" />
          </pattern>
        </defs>
        <rect width={W} height={H} fill="url(#route-grid)" />
        <rect width={W} height={H} fill="url(#route-glow)" />

        {geo && (
          <g key={trail.id}>
            <motion.path
              d={geo.d}
              fill="none"
              stroke={APP.guideCasing}
              strokeWidth="9"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
            />
            <motion.path
              d={geo.d}
              fill="none"
              stroke={APP.guide}
              strokeWidth="4.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ filter: 'drop-shadow(0 0 6px rgba(76,187,23,0.55))' }}
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
            />
            {/* Trailhead (start) and checkered finish, like the app's markers. */}
            <motion.g initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.2, type: 'spring', stiffness: 300, damping: 18 }} style={{ transformOrigin: `${geo.start[0]}px ${geo.start[1]}px` }}>
              <circle cx={geo.start[0]} cy={geo.start[1]} r="9" fill={APP.gpsOk} stroke="#fff" strokeWidth="3" />
            </motion.g>
            <motion.g initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 1.5, type: 'spring', stiffness: 300, damping: 18 }} style={{ transformOrigin: `${geo.end[0]}px ${geo.end[1]}px` }}>
              <circle cx={geo.end[0]} cy={geo.end[1]} r="9" fill="url(#route-flag)" stroke="#fff" strokeWidth="2.5" />
            </motion.g>

            {/* Scale bar */}
            <g transform={`translate(16 ${H - 18})`}>
              <path d={`M0 -5V0H${geo.barPx.toFixed(1)}V-5`} fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth="1.5" />
              <text x={geo.barPx + 6} y="0" fill="rgba(255,255,255,0.65)" fontSize="10" fontWeight="600">
                {geo.barKm < 1 ? `${Math.round(geo.barKm * 1000)} m` : `${geo.barKm} km`}
              </text>
            </g>
          </g>
        )}

        {/* North arrow */}
        <g transform={`translate(${W - 26} 26)`} opacity="0.75">
          <path d="M0 -11 L5 5 L0 2 L-5 5 Z" fill="#fff" />
          <text y="17" textAnchor="middle" fill="#fff" fontSize="9" fontWeight="700">N</text>
        </g>
      </svg>

      <div className="absolute left-3 top-3 flex flex-wrap gap-2 text-[11px] font-semibold">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-black/45 px-2.5 py-1 text-white backdrop-blur">
          <span className="h-2 w-2 rounded-full" style={{ background: APP.gpsOk }} /> Trailhead
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-black/45 px-2.5 py-1 text-white backdrop-blur">
          <span className="h-2 w-4 rounded-full" style={{ background: APP.guide }} /> GPX route
        </span>
      </div>
    </div>
  );
}
