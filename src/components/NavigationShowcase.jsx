import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence, useAnimationFrame } from 'framer-motion';
import { Activity, ShieldAlert, PlayCircle, Check, Volume2, Pause, Share2 } from 'lucide-react';
import Reveal, { EASE } from './Reveal';
import { NAVIGATION_TABS } from '../data/veredaData';
import { TRAILS, pointAlong } from '../utils/trails';
import { formatDistance, formatElevation, formatSpeed } from '../utils/units';

const ICONS = { telemetry: Activity, safety: ShieldAlert, playback: PlayCircle };
const TRAIL = TRAILS[1];
const W = 260;
const H = 300;

function useProjectedRoute(line) {
  return useMemo(() => {
    const xs = line.map((p) => p[0]);
    const ys = line.map((p) => p[1]);
    const minX = Math.min(...xs);
    const maxX = Math.max(...xs);
    const minY = Math.min(...ys);
    const maxY = Math.max(...ys);
    const s = Math.min((W - 60) / (maxX - minX), (H - 80) / (maxY - minY));
    const ox = (W - (maxX - minX) * s) / 2;
    const oy = (H - (maxY - minY) * s) / 2;
    const project = ([x, y]) => [ox + (x - minX) * s, H - (oy + (y - minY) * s)];
    const pts = line.map(project);
    return { pts, d: pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)},${y.toFixed(1)}`).join(' '), project };
  }, [line]);
}

function TopoBackdrop() {
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full" aria-hidden="true">
      <rect width={W} height={H} fill="#141a12" />
      {Array.from({ length: 11 }).map((_, i) => (
        <ellipse
          key={i}
          cx={150 + Math.sin(i) * 8}
          cy={130 + Math.cos(i) * 6}
          rx={22 + i * 17}
          ry={14 + i * 13}
          fill="none"
          stroke="#5D7A44"
          strokeOpacity={0.28 - i * 0.016}
          strokeWidth="1"
          transform={`rotate(${-18 + i * 2} 150 130)`}
        />
      ))}
    </svg>
  );
}

function PhoneScreen({ tab, unitSystem }) {
  const { pts, d, project } = useProjectedRoute(TRAIL.line);
  const [t, setT] = useState(0);
  const [speed, setSpeed] = useState(1);
  const tRef = useRef(0);

  useEffect(() => {
    tRef.current = 0;
    setT(0);
  }, [tab]);

  useAnimationFrame((_, delta) => {
    const dur = tab === 'playback' ? 9000 / speed : 12000;
    tRef.current = (tRef.current + delta / dur) % 1;
    setT(tRef.current);
  });

  let pos = project(pointAlong(TRAIL.line, t));
  // Safety demo: drift off the route in the middle of the loop.
  const drift = tab === 'safety' ? Math.max(0, Math.sin(((t - 0.35) / 0.3) * Math.PI)) * (t > 0.35 && t < 0.65 ? 1 : 0) : 0;
  pos = [pos[0] + drift * 26, pos[1] - drift * 10];
  const offRoute = drift > 0.55;

  const km = TRAIL.distanceKm * t;
  const elev = TRAIL.profile[Math.floor(t * (TRAIL.profile.length - 1))] - TRAIL.profile[0];
  const kcal = Math.round(t * 980);
  const drawn = tab === 'playback' ? t : 1;

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#141a12]">
      <TopoBackdrop />
      <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full">
        <path d={d} fill="none" stroke="#000" strokeOpacity="0.5" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
        <path d={d} fill="none" stroke={TRAIL.color} strokeOpacity={tab === 'playback' ? 0.25 : 1} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        {tab === 'playback' && (
          <path d={d} fill="none" stroke="#A8D17A" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" pathLength="1" strokeDasharray="1" strokeDashoffset={1 - drawn} />
        )}
        <circle cx={pts[0][0]} cy={pts[0][1]} r="5" fill="#121212" stroke="#fff" strokeWidth="2" />
        <circle cx={pos[0]} cy={pos[1]} r="13" fill={offRoute ? '#E5484D' : '#A8D17A'} opacity="0.25" />
        <circle cx={pos[0]} cy={pos[1]} r="6" fill="#fff" stroke={offRoute ? '#E5484D' : '#5D7A44'} strokeWidth="3" />
      </svg>

      <div className="absolute top-3 inset-x-3 flex justify-between text-[10px] font-semibold">
        <span className="glass rounded-full px-2.5 py-1 text-white">{tab === 'playback' ? '3D Replay' : 'Hike'}</span>
        <span className="glass rounded-full px-2.5 py-1 text-neutral-300">{tab === 'safety' ? 'Hybrid · 3D' : 'Satellite'}</span>
      </div>

      <AnimatePresence>
        {tab === 'safety' && offRoute && (
          <motion.div
            initial={{ y: -40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -40, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute top-11 inset-x-3 rounded-2xl bg-[#E5484D] px-3 py-2 text-[11px] font-semibold text-white flex items-center gap-2 shadow-lg"
          >
            <Volume2 className="h-3.5 w-3.5 animate-pulse" />
            You are 52 m off the verified route
          </motion.div>
        )}
      </AnimatePresence>

      <div className="absolute bottom-0 inset-x-0 rounded-t-3xl bg-[#121212]/95 border-t border-white/10 px-4 pt-3 pb-4">
        <div className="mx-auto mb-2 h-1 w-8 rounded-full bg-white/20" />
        {tab === 'playback' ? (
          <div className="space-y-2.5">
            <div className="flex items-center justify-between text-[10px] text-neutral-400 tabular-nums">
              <span>{formatDistance(km, unitSystem)}</span>
              <span>{formatDistance(TRAIL.distanceKm, unitSystem)}</span>
            </div>
            <div className="relative h-1.5 rounded-full bg-white/10">
              <div className="absolute inset-y-0 left-0 rounded-full bg-vereda-lime" style={{ width: `${t * 100}%` }} />
              <div className="absolute top-1/2 h-3.5 w-3.5 -translate-y-1/2 -translate-x-1/2 rounded-full bg-white shadow" style={{ left: `${t * 100}%` }} />
            </div>
            <div className="flex items-center justify-between">
              <div className="flex gap-1">
                {[1, 2].map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSpeed(s)}
                    className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${speed === s ? 'bg-white text-black' : 'bg-white/10 text-neutral-300'}`}
                  >
                    {s}x
                  </button>
                ))}
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-vereda-green px-2.5 py-1 text-[10px] font-bold text-white">
                <Share2 className="h-3 w-3" /> 9:16 Story
              </span>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-x-3 gap-y-2">
            {[
              ['Distance', formatDistance(km, unitSystem)],
              ['Elev. gain', formatElevation(Math.max(0, elev), unitSystem)],
              ['Speed', formatSpeed(3.2 + Math.sin(t * 20) * 0.4, unitSystem)],
              ['Calories', `${kcal} kcal`],
            ].map(([k, v]) => (
              <div key={k}>
                <p className="text-sm font-bold text-white tabular-nums">{v}</p>
                <p className="text-[10px] text-neutral-500">{k}</p>
              </div>
            ))}
            <div className="col-span-2 mt-1 flex gap-2">
              <span className="flex-1 inline-flex items-center justify-center gap-1 rounded-full bg-white/10 py-1.5 text-[10px] font-bold text-white">
                <Pause className="h-3 w-3" /> Pause
              </span>
              <span className="flex-1 inline-flex items-center justify-center rounded-full bg-[#E5484D] py-1.5 text-[10px] font-bold text-white">
                SOS
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function NavigationShowcase({ unitSystem }) {
  const [active, setActive] = useState(NAVIGATION_TABS[0].id);
  const tab = NAVIGATION_TABS.find((t) => t.id === active);

  return (
    <section id="navigation" className="relative py-20 sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/3 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-vereda-green/15 blur-[120px]"
      />
      <div className="relative max-w-6xl mx-auto px-5 sm:px-8">
        <Reveal className="text-center max-w-2xl mx-auto space-y-4">
          <span className="eyebrow">GPS navigation</span>
          <h2 className="section-title">
            Navigate with confidence, <span className="text-gradient">even off the grid.</span>
          </h2>
          <p className="text-neutral-400 leading-relaxed">
            Live tracking, safety controls, and 3D replays built for remote mountain trails.
          </p>
        </Reveal>

        <div className="mt-14 grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-7 space-y-3 order-2 lg:order-1">
            {NAVIGATION_TABS.map((t, i) => {
              const Icon = ICONS[t.id];
              const isActive = t.id === active;
              return (
                <Reveal key={t.id} delay={i * 0.06}>
                  <button
                    type="button"
                    onClick={() => setActive(t.id)}
                    aria-expanded={isActive}
                    className={`relative w-full text-left rounded-3xl border p-5 sm:p-6 transition-colors ${
                      isActive ? 'border-vereda-lime/40 bg-white/[0.05]' : 'border-white/5 bg-white/[0.02] hover:border-white/15'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <span
                        className={`h-11 w-11 shrink-0 rounded-2xl flex items-center justify-center transition-colors ${
                          isActive ? 'bg-vereda-green text-white' : 'bg-white/5 text-neutral-400'
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500">{t.label}</p>
                        <p className="text-base sm:text-lg font-bold text-white">{t.heading}</p>
                      </div>
                    </div>
                    <AnimatePresence initial={false}>
                      {isActive && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.4, ease: EASE }}
                          className="overflow-hidden"
                        >
                          <p className="mt-4 text-sm text-neutral-400 leading-relaxed">{t.description}</p>
                          <ul className="mt-4 space-y-2">
                            {t.bullets.map((b) => (
                              <li key={b} className="flex gap-2.5 text-sm text-neutral-300">
                                <Check className="h-4 w-4 mt-0.5 shrink-0 text-vereda-lime" />
                                {b}
                              </li>
                            ))}
                          </ul>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </button>
                </Reveal>
              );
            })}
          </div>

          <Reveal delay={0.1} y={50} blur={false} className="lg:col-span-5 flex justify-center order-1 lg:order-2">
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="relative w-[280px] h-[580px] rounded-[44px] border border-white/15 bg-[#0b0b0b] p-3 shadow-[0_40px_120px_-20px_rgba(93,122,68,0.45)]"
            >
              <div className="absolute top-5 left-1/2 -translate-x-1/2 z-20 h-5 w-24 rounded-full bg-black" />
              <div className="h-full w-full rounded-[34px] overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={active}
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.35 }}
                    className="h-full w-full pt-6 bg-[#121212]"
                  >
                    <PhoneScreen tab={active} unitSystem={unitSystem} />
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>
          </Reveal>
        </div>
        <span className="sr-only" aria-live="polite">
          Showing {tab.label}
        </span>
      </div>
    </section>
  );
}
