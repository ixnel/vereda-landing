import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RefreshCcw } from 'lucide-react';
import { APP } from '../utils/appTheme';
import { Icon, MI, MapCircleButton, WeatherPill } from './app/AppUi';
import ExplorerMap from './ExplorerMap';
import ElevationProfile from './ElevationProfile';
import Reveal, { EASE } from './Reveal';
import { TRAILS } from '../utils/trails';
import { TRAIL_CATEGORIES, TRAIL_DIFFICULTIES } from '../data/veredaData';
import { formatDistance, formatElevation, formatTemp } from '../utils/units';

function Chips({ options, value, onChange, label }) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {options.map((o) => (
        <button
          key={o}
          type="button"
          onClick={() => onChange(o)}
          aria-pressed={value === o}
          className={`chip ${
            value === o
              ? 'border-vereda-lime/70 bg-vereda-green/25 text-white'
              : 'border-white/10 bg-white/[0.03] text-neutral-400 hover:text-white hover:border-white/25'
          }`}
        >
          {o}
        </button>
      ))}
    </div>
  );
}

function UnitToggle({ unitSystem, onChange }) {
  return (
    <div className="glass rounded-full p-1 inline-flex text-xs font-semibold">
      {[
        ['metric', 'km · m'],
        ['imperial', 'mi · ft'],
      ].map(([key, label]) => (
        <button
          key={key}
          type="button"
          onClick={() => onChange(key)}
          aria-pressed={unitSystem === key}
          className={`relative rounded-full px-3 py-1.5 ${unitSystem === key ? 'text-black' : 'text-neutral-400 hover:text-white'}`}
        >
          {unitSystem === key && (
            <motion.span layoutId="unit-pill" className="absolute inset-0 rounded-full bg-white" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />
          )}
          <span className="relative">{label}</span>
        </button>
      ))}
    </div>
  );
}

export default function TrailExplorer({ unitSystem, onUnitSystemChange }) {
  const [category, setCategory] = useState('All');
  const [difficulty, setDifficulty] = useState('All');
  const [selectedId, setSelectedId] = useState(TRAILS[0].id);

  const visible = useMemo(
    () =>
      TRAILS.filter(
        (t) => (category === 'All' || t.category === category) && (difficulty === 'All' || t.difficulty === difficulty)
      ),
    [category, difficulty]
  );
  const visibleIds = useMemo(() => visible.map((t) => t.id), [visible]);
  const selected = TRAILS.find((t) => t.id === selectedId && visibleIds.includes(t.id)) || null;

  return (
    <section id="trails" className="relative py-20 sm:py-28">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <Reveal className="space-y-4 max-w-2xl">
            <span className="eyebrow">Trail discovery</span>
            <h2 className="section-title">
              Every verified trail, <span className="text-gradient">on one live map.</span>
            </h2>
            <p className="text-neutral-400 leading-relaxed">
              Browse Zamboanga City mountains, waterfalls, and rivers by type and difficulty. Tap a
              trailhead to fly in, trace the route, and check distance, climb, and trail weather
              before you go. Try Satellite, Hybrid, and 3D terrain, just like in the app.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="self-start lg:self-auto">
            <UnitToggle unitSystem={unitSystem} onChange={onUnitSystemChange} />
          </Reveal>
        </div>

        <div className="mt-10 grid lg:grid-cols-12 gap-6">
          <Reveal delay={0.05} className="lg:col-span-4 space-y-5 order-2 lg:order-1">
            <div className="space-y-3">
              <Chips label="Trail type" options={TRAIL_CATEGORIES} value={category} onChange={setCategory} />
              <Chips label="Difficulty" options={TRAIL_DIFFICULTIES} value={difficulty} onChange={setDifficulty} />
            </div>

            <motion.ul layout className="space-y-3">
              <AnimatePresence mode="popLayout" initial={false}>
                {visible.map((t) => {
                  const isSel = t.id === selected?.id;
                  return (
                    <motion.li
                      key={t.id}
                      layout
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.3, ease: EASE }}
                    >
                      <button
                        type="button"
                        onClick={() => setSelectedId(t.id)}
                        className="block w-full text-left rounded-[24px] p-3 transition-shadow"
                        style={{
                          background: APP.card,
                          boxShadow: isSel ? `0 0 0 2px ${APP.green}` : 'none',
                        }}
                      >
                        {/* Same layout as the app's Explore trail card (photo area uses its no-photo gradient). */}
                        <div
                          className="relative h-[112px] overflow-hidden rounded-2xl"
                          style={{ background: 'linear-gradient(90deg, #3B5B3B, #2E402E)' }}
                        >
                          <svg viewBox="0 0 300 112" preserveAspectRatio="none" className="absolute inset-0 h-full w-full opacity-25" aria-hidden="true">
                            {[0, 1, 2, 3, 4].map((i) => (
                              <path key={i} d={`M0 ${90 - i * 16} Q 80 ${60 - i * 18}, 150 ${80 - i * 14} T 300 ${70 - i * 16}`} fill="none" stroke="#A5C88A" strokeWidth="1" />
                            ))}
                          </svg>
                          <span className="absolute left-3 top-3">
                            <WeatherPill temp={formatTemp(t.tempC, unitSystem)} condition={t.condition} scale={0.8} />
                          </span>
                          <span className="absolute right-3 top-3 flex gap-2">
                            {[MI.download, MI.bookmark].map((d) => (
                              <MapCircleButton key={d} size={30} bg={APP.pill}>
                                <Icon d={d} size={16} color="#fff" />
                              </MapCircleButton>
                            ))}
                          </span>
                        </div>
                        <div className="px-1 pt-3 pb-1">
                          <p className="truncate text-[16px] font-bold text-white">{t.name}</p>
                          <p className="mt-0.5 truncate text-[12.5px]" style={{ color: APP.muted }}>
                            {t.location}
                          </p>
                          <p className="mt-2 flex items-center gap-1.5 truncate text-xs font-medium tabular-nums" style={{ color: APP.muted }}>
                            <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: t.color }} />
                            {t.difficulty} • {formatDistance(t.distanceKm, unitSystem)} • {formatElevation(t.elevationM, unitSystem)} • {t.estTime}
                          </p>
                        </div>
                      </button>
                    </motion.li>
                  );
                })}
              </AnimatePresence>
              {visible.length === 0 && (
                <li className="rounded-2xl border border-dashed border-white/10 p-6 text-center text-sm text-neutral-400">
                  No trails match these filters yet.
                </li>
              )}
            </motion.ul>
          </Reveal>

          <Reveal delay={0.1} y={40} blur={false} className="lg:col-span-8 order-1 lg:order-2">
            <ExplorerMap visibleIds={visibleIds} selectedId={selected?.id} onSelect={setSelectedId}>
              <AnimatePresence mode="wait">
                {selected && (
                  <motion.div
                    key={selected.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 12 }}
                    transition={{ duration: 0.4, ease: EASE }}
                    className="absolute left-3 right-3 sm:right-auto bottom-3 sm:w-[360px] rounded-[24px] p-4 shadow-2xl shadow-black/50"
                    style={{ background: APP.card }}
                  >
                    {/* Mirrors the app's trail detail sheet: title, location, 4 stats, elevation profile. */}
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="truncate text-lg font-bold text-white">{selected.name}</p>
                        <p className="truncate text-[13px]" style={{ color: '#E0E0E0' }}>{selected.location}</p>
                      </div>
                      <WeatherPill temp={formatTemp(selected.tempC, unitSystem)} condition={selected.condition} scale={0.8} />
                    </div>
                    <div className="mt-4 flex justify-between text-center">
                      {[
                        [selected.difficulty, 'Difficulty'],
                        [formatDistance(selected.distanceKm, unitSystem), 'Distance'],
                        [formatElevation(selected.elevationM, unitSystem), 'Elevation'],
                        [selected.estTime, 'Est. Time'],
                      ].map(([v, k]) => (
                        <div key={k}>
                          <p className="text-[14px] font-medium text-white tabular-nums">{v}</p>
                          <p className="mt-0.5 text-[12px]" style={{ color: APP.muted }}>{k}</p>
                        </div>
                      ))}
                    </div>
                    <div className="mt-3 hidden sm:block">
                      <ElevationProfile
                        id={`p-${selected.id}`}
                        values={selected.profile}
                        totalKm={selected.distanceKm}
                        unitSystem={unitSystem}
                        height={84}
                      />
                    </div>
                    {selected.hasExitLoop && (
                      <p className="mt-2 inline-flex items-center gap-1.5 text-[11px]" style={{ color: APP.muted }}>
                        <RefreshCcw className="h-3 w-3" style={{ color: APP.guide }} /> Exit route available
                      </p>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </ExplorerMap>
            <p className="mt-3 text-[11px] text-neutral-500">
              Preview routes are illustrative. Admin-verified GPX routes are in the app.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
