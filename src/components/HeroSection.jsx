import React, { useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ChevronDown, WifiOff, ShieldCheck, Users } from 'lucide-react';
import { GpsBadge, MetricsPanel } from './app/AppUi';
import HeroMap from './HeroMap';
import { EASE } from './Reveal';
import { featuredTrail } from '../utils/trails';
import { useTrails } from '../data/TrailsContext';

const HEADLINE = ['Find', 'your', 'trail.'];
const HEADLINE_ACCENT = ['Stay', 'on', 'route', 'together.'];

function LiveCard({ trail }) {
  const [sec, setSec] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setSec((v) => (v + 1) % 3600), 1000);
    return () => clearInterval(id);
  }, []);

  // Roughly 2.6 km/h on the climb, so the numbers look like a real hike.
  const progress = (sec % 900) / 900;
  const km = trail ? 0.65 * progress : 0;
  const gain = trail ? Math.round((trail.elevationM || 300) * 0.18 * progress) : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.8, delay: 1.4, ease: EASE }}
      className="w-[340px] space-y-3"
    >
      <div className="flex justify-center">
        <GpsBadge scale={0.9} />
      </div>
      <div className="shadow-2xl shadow-black/60 rounded-[24px]">
        <MetricsPanel routeName={trail ? trail.name : 'Select a Route'} seconds={sec} km={km} gainM={gain} scale={0.9} />
      </div>
      <p className="text-center text-[11px] text-neutral-400">Live Navigate screen, as it looks in the app</p>
    </motion.div>
  );
}

export default function HeroSection() {
  const { trails } = useTrails();
  const featured = featuredTrail(trails);
  const { scrollY } = useScroll();
  const textY = useTransform(scrollY, [0, 600], [0, -90]);
  const textOpacity = useTransform(scrollY, [0, 450], [1, 0]);
  const mapScale = useTransform(scrollY, [0, 800], [1, 1.08]);

  return (
    <section id="top" className="relative h-[100svh] min-h-[680px] overflow-hidden grain">
      <motion.div style={{ scale: mapScale }} className="absolute inset-0">
        <HeroMap trails={trails} />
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
            <LiveCard trail={featured} />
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
