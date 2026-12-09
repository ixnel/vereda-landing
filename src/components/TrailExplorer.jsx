import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Mountain, Clock, Route, CloudSun, RefreshCcw } from 'lucide-react';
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
                        className={`w-full text-left rounded-2xl border p-4 transition-colors ${
                          isSel
                            ? 'border-vereda-lime/50 bg-vereda-green/15'
                            : 'border-white/5 bg-white/[0.03] hover:border-white/20'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <p className="text-sm font-semibold text-white">{t.name}</p>
                            <p className="mt-0.5 text-xs text-neutral-400 inline-flex items-center gap-1">
                              <MapPin className="h-3 w-3" />
                              {t.location}
                            </p>
                          </div>
                          <span
                            className="shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide"
                            style={{ color: t.color, backgroundColor: `${t.color}1f` }}
                          >
                            {t.difficulty}
                          </span>
                        </div>
                        <div className="mt-3 flex gap-4 text-xs text-neutral-300 tabular-nums">
                          <span className="inline-flex items-center gap-1">
                            <Route className="h-3.5 w-3.5 text-neutral-500" />
                            {formatDistance(t.distanceKm, unitSystem)}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <Mountain className="h-3.5 w-3.5 text-neutral-500" />
                            {formatElevation(t.elevationM, unitSystem)}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <Clock className="h-3.5 w-3.5 text-neutral-500" />
                            {t.estTime}
                          </span>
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
                    className="absolute left-4 right-4 sm:right-auto bottom-4 sm:w-[340px] glass rounded-3xl p-4"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: selected.color }}>
                          {selected.category} · {selected.difficulty}
                        </p>
                        <p className="mt-0.5 text-sm font-bold text-white">{selected.name}</p>
                      </div>
                      <span className="shrink-0 inline-flex items-center gap-1 rounded-full bg-white/5 px-2 py-1 text-[11px] text-neutral-300">
                        <CloudSun className="h-3.5 w-3.5 text-vereda-trail" />
                        {formatTemp(selected.tempC, unitSystem)}
                      </span>
                    </div>
                    <div className="mt-2 hidden sm:block">
                      <ElevationProfile id={`p-${selected.id}`} values={selected.profile} color={selected.color} height={64} />
                    </div>
                    <div className="mt-2 grid grid-cols-3 gap-2 text-center">
                      {[
                        ['Distance', formatDistance(selected.distanceKm, unitSystem)],
                        ['Elev. gain', formatElevation(selected.elevationM, unitSystem)],
                        ['Est. time', selected.estTime],
                      ].map(([k, v]) => (
                        <div key={k} className="rounded-xl bg-white/5 py-1.5">
                          <p className="text-[13px] font-bold text-white tabular-nums">{v}</p>
                          <p className="text-[10px] text-neutral-400">{k}</p>
                        </div>
                      ))}
                    </div>
                    {selected.hasExitLoop && (
                      <p className="mt-2 inline-flex items-center gap-1.5 text-[11px] text-neutral-400">
                        <RefreshCcw className="h-3 w-3 text-vereda-lime" /> Switchable exit loop available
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
