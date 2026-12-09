import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

export default function ElevationProfile({ values, color = '#A8D17A', height = 72, id = 'elev' }) {
  const { line, area } = useMemo(() => {
    const w = 300;
    const min = Math.min(...values);
    const max = Math.max(...values);
    const pts = values.map((v, i) => [
      (i / (values.length - 1)) * w,
      height - 6 - ((v - min) / (max - min || 1)) * (height - 14),
    ]);
    const d = pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
    return { line: d, area: `${d} L${w},${height} L0,${height} Z` };
  }, [values, height]);

  return (
    <svg viewBox={`0 0 300 ${height}`} preserveAspectRatio="none" className="w-full" style={{ height }} aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-fill`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.45" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <motion.path
        key={`${id}-a`}
        d={area}
        fill={`url(#${id}-fill)`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.3 }}
      />
      <motion.path
        key={`${id}-l`}
        d={line}
        fill="none"
        stroke={color}
        strokeWidth="2"
        vectorEffect="non-scaling-stroke"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}
