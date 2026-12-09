import React, { useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ChevronDown, Mountain, Navigation, Timer, WifiOff, ShieldCheck, Users } from 'lucide-react';
import HeroMap from './HeroMap';
import { EASE } from './Reveal';
import { TRAILS } from '../utils/trails';

const HEADLINE = ['Find', 'your', 'trail.'];
const HEADLINE_ACCENT = ['Stay', 'on', 'route', 'together.'];

function LiveCard() {
  const trail = TRAILS[0];
  const [t, setT] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setT((v) => (v + 1) % 600), 1000);
    return () => clearInterval(id);
  }, []);

  const progress = (t % 140) / 140;
  const km = (trail.distanceKm * progress).toFixed(2);
  const elev = Math.round(trail.elevationM * Math.sin(progress * Math.PI * 0.6));
  const mins = Math.floor(progress * 195);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.8, delay: 1.4, ease: EASE }}
      className="glass rounded-3xl p-5 w-[300px] shadow-2xl shadow-black/50"
    >
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-vereda-lime">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full rounded-full bg-vereda-lime animate-pulseRing" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-vereda-lime" />
          </span>
          Recording hike
        </span>
        <span className="text-[11px] text-neutral-400">GPS ±4 m</span>
      </div>
      <p className="mt-2 text-sm font-semibold text-white">{trail.name}</p>
      <div className="mt-4 grid grid-cols-3 gap-2">
        {[
          { icon: Navigation, label: 'Distance', value: `${km} km` },
          { icon: Mountain, label: 'Elev. gain', value: `${elev} m` },
          { icon: Timer, label: 'Moving', value: `${Math.floor(mins / 60)}h ${String(mins % 60).padStart(2, '0')}m` },
        ].map(({ icon: Icon, label, value }) => (
          <div key={label} className="rounded-2xl bg-white/5 px-2.5 py-2">
            <Icon className="h-3.5 w-3.5 text-vereda-lime" />
            <p className="mt-1 text-[13px] font-bold tabular-nums text-white">{value}</p>
            <p className="text-[10px] text-neutral-400">{label}</p>
          </div>
        ))}
      </div>
      <div className="mt-4 h-1.5 rounded-full bg-white/10 overflow-hidden">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-vereda-green to-vereda-lime"
          animate={{ width: `${Math.max(progress * 100, 3)}%` }}
          transition={{ duration: 0.9, ease: 'linear' }}
        />
      </div>
      <p className="mt-2 text-[11px] text-neutral-400">On verified route · next turn in 320 m</p>
    </motion.div>
  );
}

export default function HeroSection() {
  const { scrollY } = useScroll();
  const textY = useTransform(scrollY, [0, 600], [0, -90]);
  const textOpacity = useTransform(scrollY, [0, 450], [1, 0]);
  const mapScale = useTransform(scrollY, [0, 800], [1, 1.08]);

  return (
    <section id="top" className="relative h-[100svh] min-h-[680px] overflow-hidden grain">
      <motion.div style={{ scale: mapScale }} className="absolute inset-0">
        <HeroMap />
      </motion.div>

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#121212] via-[#121212]/60 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#121212] to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#121212]/80 to-transparent" />

      <motion.div
        style={{ y: textY, opacity: textOpacity }}
        className="relative z-10 h-full max-w-6xl mx-auto px-5 sm:px-8 flex items-center"
      >
        <div className="w-full grid lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-7 space-y-7 pt-16">
            <motion.span
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3, ease: EASE }}
              className="eyebrow"
            >
              Zamboanga City · Android
            </motion.span>

            <h1 className="font-brand text-[42px] sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.02]">
              <span className="block">
                {HEADLINE.map((w, i) => (
                  <motion.span
                    key={w}
                    initial={{ opacity: 0, y: '0.6em', filter: 'blur(8px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    transition={{ duration: 0.7, delay: 0.45 + i * 0.08, ease: EASE }}
                    className="inline-block mr-[0.22em]"
                  >
                    {w}
                  </motion.span>
                ))}
              </span>
              <span className="block">
                {HEADLINE_ACCENT.map((w, i) => (
                  <motion.span
                    key={w}
                    initial={{ opacity: 0, y: '0.6em', filter: 'blur(8px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    transition={{ duration: 0.7, delay: 0.75 + i * 0.08, ease: EASE }}
                    className="inline-block mr-[0.22em] text-gradient"
                  >
                    {w}
                  </motion.span>
                ))}
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 1.1, ease: EASE }}
              className="text-base sm:text-lg text-neutral-300 max-w-xl leading-relaxed"
            >
              Vereda guides you along admin-verified trails with live GPS, 2D/3D maps that work
              offline, 50&nbsp;m off-route alerts, and organized group hikes. All in one app made
              for Zamboanga hikers and trail runners.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 1.25, ease: EASE }}
              className="flex flex-wrap items-center gap-3.5"
            >
              <motion.a
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                href="#download"
                className="group inline-flex items-center gap-2 rounded-full bg-vereda-green hover:bg-vereda-greenHover text-white text-sm font-semibold px-6 py-3.5 shadow-lg shadow-vereda-green/30 transition-colors"
              >
                Download for Android
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                href="#trails"
                className="inline-flex items-center justify-center rounded-full glass hover:border-vereda-lime/60 text-white text-sm font-semibold px-6 py-3.5 transition-colors"
              >
                Explore the trail map
              </motion.a>
            </motion.div>

            <motion.ul
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 1.5 }}
              className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-neutral-400"
            >
              {[
                { icon: ShieldCheck, label: 'Admin-verified GPX routes' },
                { icon: WifiOff, label: 'Offline map areas' },
                { icon: Users, label: 'Community hikes' },
              ].map(({ icon: Icon, label }) => (
                <li key={label} className="inline-flex items-center gap-1.5">
                  <Icon className="h-3.5 w-3.5 text-vereda-lime" />
                  {label}
                </li>
              ))}
            </motion.ul>
          </div>

          <div className="hidden lg:flex lg:col-span-5 justify-end pb-6">
            <LiveCard />
          </div>
        </div>
      </motion.div>

      <div className="absolute bottom-7 inset-x-0 z-10 hidden sm:flex justify-center">
      <motion.a
        href="#trails"
        aria-label="Scroll to trails"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{ opacity: { delay: 2 }, y: { duration: 2, repeat: Infinity, ease: 'easeInOut' } }}
        className="h-10 w-10 rounded-full glass flex items-center justify-center text-neutral-300"
      >
        <ChevronDown className="h-4 w-4" />
      </motion.a>
      </div>
    </section>
  );
}
