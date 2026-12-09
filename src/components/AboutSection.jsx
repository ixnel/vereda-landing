import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, ShieldCheck, Users } from 'lucide-react';
import { ABOUT_DATA } from '../data/veredaData';

export default function AboutSection() {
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
          className="lg:col-span-5 rounded-3xl border border-vereda-darkBorder bg-vereda-darkSurface p-6 sm:p-7 space-y-5"
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-vereda-lime">
              Capstone Project · {ABOUT_DATA.date}
            </p>
            <p className="text-sm font-medium text-neutral-200 mt-1.5 leading-snug">
              {ABOUT_DATA.institution}
            </p>
          </div>

          <div className="border-t border-vereda-darkBorder pt-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-2.5">
              Development Team
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {ABOUT_DATA.team.map((member, idx) => (
                <motion.li
                  key={member}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.15 + idx * 0.06, duration: 0.3 }}
                  className="text-sm font-medium text-neutral-100 bg-vereda-dark border border-vereda-darkBorder rounded-xl px-3 py-2"
                >
                  {member}
                </motion.li>
              ))}
            </ul>
          </div>

          <div className="border-t border-vereda-darkBorder pt-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
              Project Adviser
            </p>
            <p className="text-sm font-semibold text-white mt-1">
              {ABOUT_DATA.adviser}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}