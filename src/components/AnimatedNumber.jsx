import React, { useEffect, useRef } from 'react';
import { animate, useInView } from 'framer-motion';

export default function AnimatedNumber({ value, decimals = 0, duration = 1.6, suffix = '', className = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const from = useRef(0);

  useEffect(() => {
    if (!inView || !ref.current) return undefined;
    const controls = animate(from.current, value, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => {
        if (ref.current) {
          ref.current.textContent = `${v.toLocaleString(undefined, {
            minimumFractionDigits: decimals,
            maximumFractionDigits: decimals,
          })}${suffix}`;
        }
      },
    });
    from.current = value;
    return () => controls.stop();
  }, [inView, value, decimals, duration, suffix]);

  return (
    <span ref={ref} className={className}>
      0{suffix}
    </span>
  );
}
