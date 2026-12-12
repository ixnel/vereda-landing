import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RefreshCcw, Clock, MapPin, Mountain, Route as RouteIcon, TrendingUp } from 'lucide-react';
import { APP } from '../utils/appTheme';
import { WeatherPill } from './app/AppUi';
import TrailRoute from './TrailRoute';
import ElevationProfile from './ElevationProfile';
import Reveal, { EASE } from './Reveal';
import { useTrails } from '../data/TrailsContext';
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

function PhotoCarousel({ trail }) {
  const photos = trail.imageUrls;
  const [i, setI] = useState(0);
  useEffect(() => {
    if (photos.length < 2) return undefined;
    const t = setInterval(() => setI((n) => (n + 1) % photos.length), 4500);
    return () => clearInterval(t);
  }, [photos.length]);

  return (
    <div className="relative h-56 sm:h-72 overflow-hidden" style={{ background: 'linear-gradient(90deg, #3B5B3B, #2E402E)' }}>
      <AnimatePresence initial={false}>
        {photos.length > 0 && (
          <motion.img
            key={photos[i]}
            src={photos[i]}
            alt={`${trail.name} photo ${i + 1}`}
            initial={{ opacity: 0, scale: 1.06 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease: EASE }}
            className="absolute inset-0 h-full w-full object-cover"
          />
        )}
      </AnimatePresence>
      <div className="absolute inset-0 bg-gradient-to-t from-[#1E1E1E] via-black/10 to-black/30" />
      <div className="absolute left-4 top-4 flex flex-wrap gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-black/50 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
          <span className="h-2 w-2 rounded-full" style={{ background: trail.color }} /> {trail.difficulty}
        </span>
        {trail.category && (
          <span className="rounded-full bg-black/50 px-3 py-1 text-xs font-semibold text-white backdrop-blur">{trail.category}</span>
        )}
      </div>
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 sm:p-5">
        <div className="min-w-0">
          <h3 className="truncate text-2xl sm:text-3xl font-bold text-white">{trail.name}</h3>
          <p className="mt-1 inline-flex items-center gap-1.5 truncate text-sm text-neutral-200">
            <MapPin className="h-3.5 w-3.5 shrink-0" /> {trail.location}
          </p>
        </div>
        {photos.length > 1 && (
          <div className="flex shrink-0 gap-1.5 pb-1.5">
            {photos.map((u, n) => (
              <button
                key={u}
                type="button"
                aria-label={`Show photo ${n + 1}`}
                onClick={() => setI(n)}
                className="h-1.5 rounded-full transition-all"
                style={{ width: n === i ? 18 : 6, background: n === i ? '#fff' : 'rgba(255,255,255,0.55)' }}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function TrailDetail({ trail, unitSystem }) {
  const stats = [
    { icon: RouteIcon, label: 'Distance', value: formatDistance(trail.distanceKm, unitSystem) },
    { icon: TrendingUp, label: 'Elevation', value: formatElevation(trail.elevationM, unitSystem) },
    { icon: Clock, label: 'Est. time', value: trail.estTime },
    { icon: Mountain, label: 'Difficulty', value: trail.difficulty },
  ];
  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.4, ease: EASE }}
      className="overflow-hidden rounded-[28px] border border-white/[0.06] shadow-2xl shadow-black/40"
      style={{ background: APP.card }}
    >
      <PhotoCarousel trail={trail} />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 px-4 sm:px-5 pt-1">
        {stats.map(({ icon: I, label, value }) => (
          <div key={label} className="rounded-2xl px-3 py-3" style={{ background: APP.pill }}>
            <I className="h-4 w-4" style={{ color: APP.guide }} />
            <p className="mt-2 text-base font-bold text-white tabular-nums">{value}</p>
            <p className="text-[11px]" style={{ color: APP.muted }}>{label}</p>
          </div>
        ))}
      </div>

      <div className="grid sm:grid-cols-2 gap-3 p-4 sm:p-5">
        <TrailRoute trail={trail} className="h-56 sm:h-auto sm:min-h-[220px]" />
        <div className="flex flex-col rounded-[24px] p-4" style={{ background: '#181818' }}>
          <div className="flex items-center justify-between">
            <p className="text-sm font-bold text-white">Elevation profile</p>
            {trail.tempC != null && (
              <WeatherPill temp={formatTemp(trail.tempC, unitSystem)} condition={trail.condition} scale={0.75} />
            )}
          </div>
          <div className="mt-3 flex-1">
            {trail.profile ? (
              <ElevationProfile
                id={`p-${trail.id}`}
                values={trail.profile}
                totalKm={trail.distanceKm}
                unitSystem={unitSystem}
                height={120}
              />
            ) : (
              <p className="text-xs" style={{ color: APP.muted }}>Elevation data for this trail is coming soon.</p>
            )}
          </div>
          {trail.description && (
            <p className="mt-3 line-clamp-3 text-xs leading-relaxed" style={{ color: APP.muted }}>{trail.description}</p>
          )}
          {trail.hasExitLoop && (
            <p className="mt-3 inline-flex items-center gap-1.5 text-[11px]" style={{ color: APP.muted }}>
              <RefreshCcw className="h-3 w-3" style={{ color: APP.guide }} /> Separate exit route available in the app
            </p>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export default function TrailExplorer({ unitSystem, onUnitSystemChange }) {
  const [category, setCategory] = useState('All');
  const [difficulty, setDifficulty] = useState('All');
  const { trails, status } = useTrails();
  const [selectedId, setSelectedId] = useState(null);

  const visible = useMemo(
    () =>
      trails.filter(
        (t) =>
          (category === 'All' || t.category.toLowerCase() === category.toLowerCase()) &&
          (difficulty === 'All' || t.difficulty === difficulty)
      ),
    [trails, category, difficulty]
  );
  const selected =
    visible.find((t) => t.id === selectedId) || (selectedId === null ? visible[0] : null) || null;

  return (
    <section id="trails" className="relative py-20 sm:py-28">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <Reveal className="space-y-4 max-w-2xl">
            <span className="eyebrow">Trail discovery</span>
            <h2 className="section-title">
              Every verified trail, <span className="text-gradient">ready before you go.</span>
            </h2>
            <p className="text-neutral-400 leading-relaxed">
              Browse Zamboanga City mountains, waterfalls, and rivers by type and difficulty. Pick a
              trail to see its photos, the exact GPX route, distance, climb, and the elevation
              profile, the same details you get in the app.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="self-start lg:self-auto">
            <UnitToggle unitSystem={unitSystem} onChange={onUnitSystemChange} />
          </Reveal>
        </div>

        <div className="mt-10 grid lg:grid-cols-12 gap-6">
          <Reveal delay={0.05} className="lg:col-span-4 space-y-5 min-w-0">
            <div className="space-y-3">
              <Chips label="Trail type" options={TRAIL_CATEGORIES} value={category} onChange={setCategory} />
              <Chips label="Difficulty" options={TRAIL_DIFFICULTIES} value={difficulty} onChange={setDifficulty} />
            </div>

            <motion.ul layout className="-mx-5 px-5 sm:mx-0 sm:px-0 flex gap-3 overflow-x-auto snap-x snap-mandatory pt-1 pb-2 lg:block lg:py-0 lg:space-y-3 lg:overflow-visible lg:pb-0 [scrollbar-width:none]">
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
                      className="w-[280px] shrink-0 snap-start lg:w-auto"
                    >
                      <button
                        type="button"
                        onClick={() => setSelectedId(t.id)}
                        aria-pressed={isSel}
                        className="flex w-full items-center gap-3 rounded-[20px] p-2.5 text-left transition-all hover:bg-white/[0.04]"
                        style={{
                          background: isSel ? '#232a1f' : APP.card,
                          boxShadow: isSel ? `0 0 0 2px ${APP.green}` : '0 0 0 1px rgba(255,255,255,0.04)',
                        }}
                      >
                        <span
                          className="relative h-[72px] w-[88px] shrink-0 overflow-hidden rounded-2xl"
                          style={{ background: 'linear-gradient(90deg, #3B5B3B, #2E402E)' }}
                        >
                          {t.imageUrls[0] && (
                            <img src={t.imageUrls[0]} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
                          )}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-[15px] font-bold text-white">{t.name}</span>
                          <span className="mt-0.5 block truncate text-[12px]" style={{ color: APP.muted }}>{t.location}</span>
                          <span className="mt-1.5 flex items-center gap-1.5 truncate text-[11.5px] font-medium tabular-nums" style={{ color: APP.muted }}>
                            <span className="h-2 w-2 shrink-0 rounded-full" style={{ background: t.color }} />
                            {t.difficulty} • {formatDistance(t.distanceKm, unitSystem)} • {formatElevation(t.elevationM, unitSystem)}
                          </span>
                        </span>
                      </button>
                    </motion.li>
                  );
                })}
              </AnimatePresence>
              {status === 'loading' &&
                [0, 1, 2].map((i) => (
                  <li key={i} className="h-[92px] w-[280px] shrink-0 animate-pulse rounded-[20px] lg:w-auto" style={{ background: APP.card }} />
                ))}
              {status === 'error' && (
                <li className="w-full rounded-2xl border border-dashed border-white/10 p-6 text-center text-sm text-neutral-400">
                  Trails couldn&apos;t be loaded right now. Open the Vereda app to browse every verified route.
                </li>
              )}
              {status !== 'loading' && status !== 'error' && visible.length === 0 && (
                <li className="w-full rounded-2xl border border-dashed border-white/10 p-6 text-center text-sm text-neutral-400">
                  {category === 'All' ? 'No trails yet.' : `No ${category} routes yet`}
                </li>
              )}
            </motion.ul>
          </Reveal>

          <Reveal delay={0.1} y={40} blur={false} className="lg:col-span-8 min-w-0">
            <div className="lg:sticky lg:top-24">
              <AnimatePresence mode="wait">
                {selected ? (
                  <TrailDetail key={selected.id} trail={selected} unitSystem={unitSystem} />
                ) : (
                  <motion.div
                    key="empty"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className={`h-[520px] rounded-[28px] ${status === 'loading' ? 'animate-pulse' : ''}`}
                    style={{ background: APP.card }}
                  />
                )}
              </AnimatePresence>
              <p className="mt-3 text-[11px] text-neutral-500">
                From the Vereda trail catalog. Routes are the official GPX tracks. Weather by Open-Meteo.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
