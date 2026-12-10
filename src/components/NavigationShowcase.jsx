import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Activity, ShieldAlert, PlayCircle, Check } from 'lucide-react';
import Reveal, { EASE } from './Reveal';
import { NAVIGATION_TABS } from '../data/veredaData';
import PhoneMap from './PhoneMap';
import { featuredTrail } from '../utils/trails';
import { useTrails } from '../data/TrailsContext';
import { APP } from '../utils/appTheme';
import {
  Icon,
  MI,
  MapCircleButton,
  GpsBadge,
  MetricsPanel,
  formatElapsed,
  distanceValue,
  elevationValue,
  distUnit,
  elevUnit,
} from './app/AppUi';

const ICONS = { telemetry: Activity, safety: ShieldAlert, playback: PlayCircle };

/** Elevation gained after fraction t of the route (from the GPX profile if there is one). */
function gainAt(trail, t) {
  const p = trail.profile;
  if (!p) return (trail.elevationM || 0) * t;
  const end = Math.floor(t * (p.length - 1));
  let g = 0;
  for (let i = 1; i <= end; i++) if (p[i] > p[i - 1]) g += p[i] - p[i - 1];
  return g;
}
const S = 0.66; // the app is laid out for ~390 px wide phones; the mockup screen is ~256 px

const LOOP_MS = { telemetry: 16000, safety: 14000, playback: 10000 };

function offRouteMetres(mode, t) {
  if (mode !== 'safety' || t < 0.35 || t > 0.75) return 0;
  return Math.sin(((t - 0.35) / 0.4) * Math.PI) * 62;
}

function NavigateOverlay({ trail, mode, t, unitSystem }) {
  const km = trail.distanceKm * t;
  const sec = Math.round((km / 2.8) * 3600);
  const gain = gainAt(trail, t);
  const off = offRouteMetres(mode, t);
  const offRoute = off > 50;
  return (
    <>
      <div className="absolute inset-x-0 top-0 flex items-start justify-between" style={{ padding: 16 * S, paddingTop: 22 }}>
        <MapCircleButton size={44 * S}>
          <Icon d={MI.chevronDown} size={28 * S} color="#fff" />
        </MapCircleButton>
        <GpsBadge scale={S * 0.95} />
        <span style={{ width: 44 * S }} />
      </div>

      <div className="absolute inset-x-0 bottom-0">
        <div className="flex items-end justify-between" style={{ padding: `0 ${16 * S}px ${12 * S}px` }}>
          <MapCircleButton size={44 * S}>
            <Icon d={MI.warning} size={24 * S} color={APP.red} />
          </MapCircleButton>
          <div className="flex flex-col" style={{ gap: 12 * S }}>
            <MapCircleButton size={44 * S}>
              <Icon d={MI.layers} size={22 * S} color="#fff" />
            </MapCircleButton>
            <MapCircleButton size={44 * S}>
              <span style={{ fontSize: 13 * S, fontWeight: 700 }}>3D</span>
            </MapCircleButton>
            <MapCircleButton size={44 * S}>
              <Icon d={MI.myLocation} size={22 * S} color="#fff" />
            </MapCircleButton>
          </div>
        </div>

        <div style={{ padding: `0 ${12 * S}px ${12 * S}px` }}>
          <MetricsPanel routeName={trail.name} seconds={sec} km={km} gainM={gain} unitSystem={unitSystem} scale={S} />
        </div>

        <div style={{ background: APP.bg, borderRadius: `${24 * S}px ${24 * S}px 0 0`, padding: `${10 * S}px ${16 * S}px ${20 * S}px` }}>
          <div className="mx-auto rounded-full" style={{ width: 48 * S, height: 4 * S, background: '#616161', marginBottom: 14 * S }} />
          <div className="flex" style={{ gap: 12 * S }}>
            <span
              className="flex flex-1 items-center justify-center font-bold text-white"
              style={{ height: 56 * S, borderRadius: 28 * S, background: APP.green, fontSize: 16 * S, gap: 8 * S }}
            >
              <Icon d={MI.pause} size={24 * S} color="#fff" /> Pause
            </span>
            <span
              className="flex flex-1 items-center justify-center font-bold text-white"
              style={{ height: 56 * S, borderRadius: 28 * S, background: APP.panel, fontSize: 16 * S, gap: 8 * S }}
            >
              <Icon d={MI.stop} size={22 * S} color="#fff" /> Finish
            </span>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {offRoute && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.25 }}
            className="absolute flex items-center text-white shadow-lg"
            style={{
              left: 16 * S,
              right: 16 * S,
              bottom: 330 * S,
              background: APP.red,
              borderRadius: 18 * S,
              padding: `${12 * S}px ${14 * S}px`,
              gap: 10 * S,
              fontSize: 14 * S,
              lineHeight: 1.35,
            }}
          >
            <img src="/logo.svg" alt="" style={{ width: 22 * S, height: 22 * S, filter: 'brightness(0) invert(1)' }} />
            <span>Off route warning! You are {Math.round(off)} m away from the trail.</span>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function PlaybackOverlay({ trail, t, speed, onSpeed, unitSystem }) {
  const km = trail.distanceKm * t;
  const sec = Math.round((km / 2.8) * 3600);
  const gain = gainAt(trail, t);
  const shadow = '0 2px 4px rgba(0,0,0,0.55)';
  return (
    <>
      <div className="absolute" style={{ top: 22, left: 16 * S }}>
        <MapCircleButton size={44 * S} bg={APP.card}>
          <Icon d={MI.chevronLeft} size={28 * S} color="#fff" />
        </MapCircleButton>
      </div>
      <div className="absolute inset-x-0 text-center text-white" style={{ top: 22 + 42 * S }}>
        <div className="flex items-center justify-center" style={{ gap: 8 * S }}>
          <img src="/logo.svg" alt="" style={{ height: 26 * S, filter: 'brightness(0) invert(1)' }} />
          <span style={{ fontFamily: 'Sora, sans-serif', fontSize: 26 * S, fontWeight: 800, letterSpacing: 0.5, textShadow: shadow }}>
            Vereda
          </span>
        </div>
        <p className="truncate" style={{ fontSize: 14 * S, fontWeight: 600, marginTop: 6 * S, padding: `0 ${16 * S}px`, textShadow: shadow }}>
          {trail.name} • {trail.location}
        </p>
      </div>
      <div className="absolute inset-x-0 bottom-0" style={{ padding: `${24 * S}px ${20 * S}px ${20 * S}px` }}>
        <div className="flex justify-between text-center text-white">
          {[
            ['Time', formatElapsed(sec)],
            ['Distance', `${distanceValue(km, unitSystem)} ${distUnit(unitSystem)}`],
            ['Elevation Gain', `${elevationValue(gain, unitSystem)} ${elevUnit(unitSystem)}`],
          ].map(([label, value]) => (
            <div key={label} className="flex-1">
              <p style={{ fontSize: 12 * S, fontWeight: 600, textShadow: shadow }}>{label}</p>
              <p className="tabular-nums" style={{ fontSize: 24 * S, fontWeight: 700, marginTop: 4 * S, textShadow: shadow }}>
                {value}
              </p>
            </div>
          ))}
        </div>
        <div
          className="flex items-center"
          style={{ marginTop: 18 * S, height: 64 * S, borderRadius: 32 * S, background: APP.card, padding: `0 ${12 * S}px`, gap: 8 * S }}
        >
          <MapCircleButton size={44 * S} bg={APP.green}>
            <Icon d={MI.pause} size={26 * S} color="#fff" />
          </MapCircleButton>
          <div className="relative flex-1" style={{ height: 4 * S, borderRadius: 4, background: 'rgba(158,158,158,0.3)', margin: `0 ${10 * S}px` }}>
            <div className="absolute inset-y-0 left-0 rounded-full" style={{ width: `${t * 100}%`, background: APP.green }} />
            <div
              className="absolute top-1/2 rounded-full"
              style={{ left: `${t * 100}%`, width: 14 * S, height: 14 * S, background: APP.green, transform: 'translate(-50%,-50%)' }}
            />
          </div>
          <button
            type="button"
            onClick={onSpeed}
            className="font-bold text-white"
            style={{ fontSize: 16 * S, padding: `${14 * S}px ${12 * S}px` }}
            aria-label="Change playback speed"
          >
            {speed}x
          </button>
        </div>
      </div>
    </>
  );
}

function PhoneScreen({ trail, tab, unitSystem }) {
  const [t, setT] = useState(0);
  const [speed, setSpeed] = useState(1);
  const clock = useRef({ t: 0, last: performance.now() });

  useEffect(() => {
    clock.current = { t: 0, last: performance.now() };
    setT(0);
  }, [tab]);

  const advance = () => {
    const now = performance.now();
    const c = clock.current;
    const mult = tab === 'playback' ? speed : 1;
    c.t = (c.t + ((now - c.last) / LOOP_MS[tab]) * mult) % 1;
    c.last = now;
    return c.t;
  };

  useEffect(() => {
    const id = setInterval(() => setT(advance()), 100);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tab, speed]);

  const getState = () => {
    const now = advance();
    return { t: now, offset: offRouteMetres(tab, now), mode: tab };
  };

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#121212] font-[Roboto,Inter,sans-serif]">
      <PhoneMap trail={trail} getState={getState} />
      {tab === 'playback' ? (
        <PlaybackOverlay trail={trail} t={t} speed={speed} onSpeed={() => setSpeed((v) => (v === 1 ? 2 : 1))} unitSystem={unitSystem} />
      ) : (
        <NavigateOverlay trail={trail} mode={tab} t={t} unitSystem={unitSystem} />
      )}
    </div>
  );
}

export default function NavigationShowcase({ unitSystem }) {
  const { trails } = useTrails();
  const trail = featuredTrail(trails);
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
                {trail ? (
                  <PhoneScreen trail={trail} tab={active} unitSystem={unitSystem} />
                ) : (
                  <div className="flex h-full items-center justify-center bg-[#121212]">
                    <div className="h-8 w-8 animate-spin rounded-full border-2 border-vereda-green/30 border-t-vereda-green" />
                  </div>
                )}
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
