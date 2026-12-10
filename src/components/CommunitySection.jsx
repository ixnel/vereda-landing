import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, PenLine, MapPinned, UserCheck, Mountain } from 'lucide-react';
import CardMap from './CardMap';
import { WeatherPill } from './app/AppUi';
import { APP } from '../utils/appTheme';
import { useTrails } from '../data/TrailsContext';
import Reveal, { EASE } from './Reveal';
import { COMMUNITY_HIKES, TRAIL_DIFFICULTIES } from '../data/veredaData';
import { DIFFICULTY_COLORS } from '../utils/geo';
import { formatDistance, formatElevation, formatTemp } from '../utils/units';

const STEPS = [
  { icon: PenLine, title: 'Host an activity', body: 'Set the date, difficulty, slots, fees, and weather policy.' },
  { icon: MapPinned, title: 'Pin the meetup', body: 'Drop assembly and jump-off pins right on the map.' },
  { icon: UserCheck, title: 'Approve joiners', body: 'Review join requests and keep your group list tidy.' },
  { icon: Mountain, title: 'Hike together', body: 'Everyone follows the same verified route on the day.' },
];

export default function CommunitySection({ unitSystem = 'metric' }) {
  const [difficulty, setDifficulty] = useState('All');
  const [pendingIds, setPendingIds] = useState([]);
  const { trails } = useTrails();

  const hikes = useMemo(
    () => COMMUNITY_HIKES.filter((h) => difficulty === 'All' || h.difficulty === difficulty),
    [difficulty]
  );

  const toggleJoin = (id) =>
    setPendingIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  return (
    <section id="community" className="relative py-20 sm:py-28">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <Reveal className="max-w-2xl space-y-4">
            <span className="eyebrow">Community hub</span>
            <h2 className="section-title">
              Host, join, and <span className="text-gradient">hike together.</span>
            </h2>
            <p className="text-neutral-400 leading-relaxed">
              Replace scattered group posts with one organized listing: schedule, meetup pins, itemized fees, and a clear headcount.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <div role="group" aria-label="Filter by difficulty" className="glass rounded-full p-1 flex text-xs font-semibold">
              {TRAIL_DIFFICULTIES.map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setDifficulty(d)}
                  aria-pressed={difficulty === d}
                  className={`relative rounded-full px-3.5 py-1.5 ${difficulty === d ? 'text-white' : 'text-neutral-400 hover:text-white'}`}
                >
                  {difficulty === d && (
                    <motion.span layoutId="community-pill" className="absolute inset-0 rounded-full bg-vereda-green" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />
                  )}
                  <span className="relative">{d}</span>
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        <div className="mt-12 relative grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <motion.div
            aria-hidden="true"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.4, ease: EASE }}
            className="hidden lg:block absolute top-[34px] left-[12%] right-[12%] h-px origin-left bg-gradient-to-r from-vereda-green via-vereda-lime to-vereda-trail"
          />
          {STEPS.map(({ icon: Icon, title, body }, i) => (
            <Reveal key={title} delay={i * 0.12} className="relative text-center px-3">
              <span className="relative mx-auto flex h-[68px] w-[68px] items-center justify-center rounded-full border border-white/10 bg-[#161718]">
                <Icon className="h-6 w-6 text-vereda-lime" />
                <span className="absolute -top-1 -right-1 h-6 w-6 rounded-full bg-vereda-green text-[11px] font-bold flex items-center justify-center">
                  {i + 1}
                </span>
              </span>
              <p className="mt-4 text-sm font-bold text-white">{title}</p>
              <p className="mt-1 text-xs text-neutral-400 leading-relaxed">{body}</p>
            </Reveal>
          ))}
        </div>

        <motion.div layout className="mt-14 grid md:grid-cols-3 gap-5">
          <AnimatePresence mode="popLayout" initial={false}>
            {hikes.map((hike, idx) => {
              const pending = pendingIds.includes(hike.id);
              // Sample listings, each pinned to one of your real trails (the app titles a hike by its route).
              const trail = trails.length ? trails[COMMUNITY_HIKES.indexOf(hike) % trails.length] : null;
              const difficulty = trail ? trail.difficulty : hike.difficulty;
              const diffColor = DIFFICULTY_COLORS[difficulty];
              const btn = hike.isHostedByMe
                ? { label: 'Manage', bg: APP.pill }
                : pending
                  ? { label: 'Cancel Request', bg: APP.red }
                  : { label: 'Join', bg: APP.green };
              return (
                <motion.article
                  key={hike.id}
                  layout
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.5, delay: idx * 0.08, ease: EASE }}
                  whileHover={{ y: -6 }}
                  className="rounded-[24px] p-3"
                  style={{ background: APP.card }}
                >
                  {/* Same layout as the app's community hike card. */}
                  <div className="relative h-[180px] overflow-hidden rounded-2xl bg-neutral-700">
                    {trail && <CardMap trail={trail} />}
                    {trail?.tempC != null && (
                      <span className="absolute left-3 top-3">
                        <WeatherPill temp={formatTemp(trail.tempC, unitSystem)} condition={trail.condition} scale={0.9} />
                      </span>
                    )}
                    <span
                      className="absolute right-3 top-3 rounded-full px-4 py-2 text-[14px] font-bold"
                      style={{ background: APP.pill, color: hike.status === 'Open' ? APP.green : APP.red }}
                    >
                      {hike.status}
                    </span>
                  </div>

                  <div className="px-1 pt-4 pb-1">
                    <div className="flex items-start gap-2">
                      <div className="min-w-0 flex-1">
                        <h3 className="truncate text-[18px] font-bold text-white">{trail ? trail.name : hike.title}</h3>
                        <p className="mt-1 truncate text-[13px]" style={{ color: APP.muted }}>
                          {trail ? trail.location : hike.location}
                        </p>
                      </div>
                      <div className="flex shrink-0 items-center gap-1.5">
                        <div className="flex -space-x-2">
                          {['#8D6E63', '#5D7A44', '#78909C'].map((c, i) => (
                            <span
                              key={c}
                              className="flex h-6 w-6 items-center justify-center rounded-full border-2 text-white"
                              style={{ background: c, borderColor: APP.card, zIndex: 3 - i }}
                            >
                              <User className="h-3.5 w-3.5" />
                            </span>
                          ))}
                        </div>
                        <span className="text-xs font-medium tabular-nums" style={{ color: '#E0E0E0' }}>
                          {hike.currentParticipants + (pending ? 1 : 0)}/{hike.maxParticipants} Joined
                        </span>
                      </div>
                    </div>
                    <p className="mt-2 flex items-center gap-1.5 truncate text-xs font-medium" style={{ color: APP.muted }}>
                      <span className="h-3 w-3 shrink-0 rounded-full" style={{ background: diffColor }} />
                      {trail
                        ? `${difficulty} • ${formatDistance(trail.distanceKm, unitSystem)} • ${formatElevation(trail.elevationM, unitSystem)} • ${trail.estTime}`
                        : `${difficulty} • ${formatDistance(hike.distanceKm, unitSystem)} • ${formatElevation(hike.elevationGainM, unitSystem)} • ${hike.estimatedTime}`}
                    </p>
                    <p className="mt-2 truncate text-xs" style={{ color: APP.muted }}>
                      {hike.date} · {hike.assemblyTime} · {hike.fees}
                    </p>
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.97 }}
                      onClick={() => !hike.isHostedByMe && toggleJoin(hike.id)}
                      className="mt-4 flex h-12 w-full items-center justify-center rounded-2xl text-[15px] font-bold text-white transition-colors"
                      style={{ background: btn.bg }}
                    >
                      {btn.label}
                    </motion.button>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
