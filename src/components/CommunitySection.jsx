import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Users, Calendar, Clock, Wallet, Check, UserPlus, Flag, PenLine, MapPinned, UserCheck, Mountain } from 'lucide-react';
import Reveal, { EASE } from './Reveal';
import { COMMUNITY_HIKES, TRAIL_DIFFICULTIES } from '../data/veredaData';
import { DIFFICULTY_COLORS } from '../utils/geo';
import { formatDistance, formatElevation } from '../utils/units';

const STEPS = [
  { icon: PenLine, title: 'Host an activity', body: 'Set the date, difficulty, slots, fees, and weather policy.' },
  { icon: MapPinned, title: 'Pin the meetup', body: 'Drop assembly and jump-off pins right on the map.' },
  { icon: UserCheck, title: 'Approve joiners', body: 'Review join requests and keep your group list tidy.' },
  { icon: Mountain, title: 'Hike together', body: 'Everyone follows the same verified route on the day.' },
];

function initials(name) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((n) => n[0])
    .join('');
}

export default function CommunitySection({ unitSystem = 'metric' }) {
  const [difficulty, setDifficulty] = useState('All');
  const [pendingIds, setPendingIds] = useState([]);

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
              const color = DIFFICULTY_COLORS[hike.difficulty];
              const joined = hike.currentParticipants + (pending ? 1 : 0);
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
                  className="group relative rounded-[28px] border border-white/[0.07] bg-[#161718] p-6 flex flex-col justify-between gap-5 hover:border-vereda-lime/30 transition-colors"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full" style={{ color, backgroundColor: `${color}1f` }}>
                        {hike.difficulty} · {hike.activityType}
                      </span>
                      <span className="text-[11px] font-semibold text-vereda-lime">{hike.status}</span>
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white leading-snug">{hike.title}</h3>
                      <p className="text-xs text-neutral-400 mt-1">
                        Organized by <span className="text-neutral-200">{hike.hostName}</span>
                      </p>
                    </div>
                    <div className="space-y-2 text-xs text-neutral-300">
                      {[
                        [MapPin, `Assembly: ${hike.assemblyPoint}`],
                        [Flag, `Jump-off: ${hike.jumpOffPoint}`],
                        [Calendar, `${hike.date} · ${hike.assemblyTime}`],
                        [Wallet, hike.fees],
                      ].map(([Icon, text]) => (
                        <p key={text} className="flex items-center gap-2">
                          <Icon className="h-3.5 w-3.5 text-vereda-lime shrink-0" />
                          <span className="truncate">{text}</span>
                        </p>
                      ))}
                    </div>
                    <div className="grid grid-cols-3 gap-2 rounded-2xl bg-white/[0.03] border border-white/5 p-3 text-center text-[11px] tabular-nums">
                      <div>
                        <p className="font-bold text-white">{formatDistance(hike.distanceKm, unitSystem)}</p>
                        <p className="text-neutral-500">Distance</p>
                      </div>
                      <div>
                        <p className="font-bold text-white">{formatElevation(hike.elevationGainM, unitSystem)}</p>
                        <p className="text-neutral-500">Elev. gain</p>
                      </div>
                      <div>
                        <p className="font-bold text-white inline-flex items-center gap-1">
                          <Clock className="h-3 w-3 text-vereda-lime" />
                          {hike.estimatedTime}
                        </p>
                        <p className="text-neutral-500">Est. time</p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3 pt-3 border-t border-white/5">
                    <div className="flex items-center justify-between text-xs text-neutral-300 tabular-nums">
                      <span className="inline-flex items-center gap-1.5">
                        <Users className="h-3.5 w-3.5 text-vereda-lime" />
                        {joined}/{hike.maxParticipants} joined
                      </span>
                      <div className="flex -space-x-2">
                        {[hike.hostName, 'A B', 'C D'].map((n, i) => (
                          <span
                            key={i}
                            className="h-6 w-6 rounded-full border-2 border-[#161718] text-[9px] font-bold flex items-center justify-center text-black"
                            style={{ background: ['#A8D17A', '#F2A541', '#7CC4E8'][i] }}
                          >
                            {i === 0 ? initials(n) : ''}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                      <motion.div
                        className="h-full rounded-full bg-gradient-to-r from-vereda-green to-vereda-lime"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${(joined / hike.maxParticipants) * 100}%` }}
                        animate={{ width: `${(joined / hike.maxParticipants) * 100}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: EASE }}
                      />
                    </div>
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.97 }}
                      onClick={() => toggleJoin(hike.id)}
                      className={`w-full inline-flex items-center justify-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-semibold transition-colors ${
                        pending
                          ? 'border border-vereda-lime/60 text-vereda-lime bg-transparent'
                          : 'bg-vereda-green hover:bg-vereda-greenHover text-white'
                      }`}
                    >
                      {pending ? (
                        <>
                          <Check className="h-3.5 w-3.5" /> Request sent
                        </>
                      ) : (
                        <>
                          <UserPlus className="h-3.5 w-3.5" /> Request to join
                        </>
                      )}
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
