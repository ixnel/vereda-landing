import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, ShieldCheck, Users } from 'lucide-react';
import { ABOUT_DATA } from '../data/veredaData';
import { useTrails } from '../data/TrailsContext';
import { APP } from '../utils/appTheme';

// Initials avatars in the app's palette (brand green, guide route, recorded track, paused amber).
const AVATAR_COLORS = [APP.green, '#1E5631', '#00509E', '#8A6A2A'];
const initials = (name) => {
  const words = name.split(/\s+/).filter((w) => /^[A-Z]/.test(w) && !/\.$/.test(w));
  return (words[0][0] + (words.length > 1 ? words[words.length - 1][0] : '')).toUpperCase();
};

export default function AboutSection() {
  const { trails } = useTrails();
  return (
    <section id="about" className="py-20 sm:py-28">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7 space-y-5"
        >
          <span className="eyebrow">{ABOUT_DATA.eyebrow}</span>
          <h2 className="section-title">
            {ABOUT_DATA.heading}
          </h2>
          <p className="text-sm sm:text-base text-neutral-400 leading-relaxed">
            {ABOUT_DATA.description}
          </p>

          <div className="grid sm:grid-cols-3 gap-3.5 pt-2">
            {[
              {
                icon: MapPin,
                label: 'Zamboanga City',
                sub: 'Verified local trails',
              },
              {
                icon: ShieldCheck,
                label: 'Safety-First',
                sub: 'Offline maps & 50m alerts',
              },
              {
                icon: Users,
                label: 'Community-Built',
                sub: 'Structured group hikes',
              },
            ].map(({ icon: Icon, label, sub }, idx) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.12 + idx * 0.08, duration: 0.35 }}
                whileHover={{ y: -3, transition: { duration: 0.18 } }}
                className="rounded-2xl border border-vereda-darkBorder bg-vereda-darkSurface p-4 space-y-1.5 hover:border-vereda-green/50 transition-colors"
              >
                <Icon className="h-4 w-4 text-vereda-lime" />
                <p className="text-sm font-bold text-white">{label}</p>
                <p className="text-xs text-neutral-400">{sub}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 relative overflow-hidden rounded-3xl border border-vereda-darkBorder bg-vereda-darkSurface p-6 sm:p-7"
        >
          <div className="pointer-events-none absolute -top-24 -right-20 h-56 w-56 rounded-full bg-vereda-green/20 blur-3xl" />

          <div className="relative flex items-center gap-3">
            <img src="/logo.svg" alt="" className="h-10 w-10" />
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-vereda-lime">The team</p>
              <p className="text-lg font-bold text-white leading-tight">Made in Zamboanga City</p>
            </div>
          </div>

          <ul className="relative mt-6 space-y-2.5">
            {ABOUT_DATA.team.map((member, idx) => (
              <motion.li
                key={member}
                initial={{ opacity: 0, x: 16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.15 + idx * 0.07, duration: 0.35 }}
                whileHover={{ x: 4, transition: { duration: 0.15 } }}
                className="flex items-center gap-3 rounded-2xl border border-vereda-darkBorder bg-vereda-dark px-3 py-2.5 hover:border-vereda-green/50 transition-colors"
              >
                <span
                  className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-xs font-bold text-white"
                  style={{ background: AVATAR_COLORS[idx % AVATAR_COLORS.length] }}
                >
                  {initials(member)}
                </span>
                <span className="text-sm font-semibold text-neutral-100">{member}</span>
              </motion.li>
            ))}
          </ul>

          <div className="relative mt-6 grid grid-cols-3 gap-2 border-t border-vereda-darkBorder pt-5 text-center">
            {[
              { value: trails.length ? String(trails.length) : '--', label: 'Verified trails' },
              { value: '3', label: 'Trail types' },
              { value: 'Android', label: 'Available on' },
            ].map(({ value, label }) => (
              <div key={label}>
                <p className="text-lg font-bold text-white">{value}</p>
                <p className="text-[11px] text-neutral-400">{label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}