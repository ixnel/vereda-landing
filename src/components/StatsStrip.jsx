import React from 'react';
import { Mountain, WifiOff, BellRing, Layers, Bot, Siren, Award, Users, Box } from 'lucide-react';
import AnimatedNumber from './AnimatedNumber';
import Reveal from './Reveal';

const MARQUEE = [
  { icon: Mountain, label: 'Verified trail catalog' },
  { icon: WifiOff, label: 'Offline map areas' },
  { icon: BellRing, label: '50 m off-route alerts' },
  { icon: Layers, label: 'Standard · Satellite · Hybrid' },
  { icon: Box, label: '3D terrain & playback' },
  { icon: Bot, label: 'Mochi AI assistant' },
  { icon: Siren, label: 'Emergency SOS' },
  { icon: Award, label: '40 badges to earn' },
  { icon: Users, label: 'Community hikes' },
];

const STATS = [
  { value: 50, suffix: ' m', label: 'Off-route alert threshold' },
  { value: 3, suffix: '', label: 'Map styles in 2D or 3D' },
  { value: 40, suffix: '', label: 'Achievement badges' },
  { value: 2, suffix: '', label: 'Activity modes: Hike & Trail Run' },
];

export default function StatsStrip() {
  return (
    <section aria-label="Highlights" className="relative py-14">
      <div className="relative overflow-hidden border-y border-white/5 bg-white/[0.02] py-4 [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
        <div className="flex w-max animate-marquee gap-10 pr-10">
          {[...MARQUEE, ...MARQUEE].map(({ icon: Icon, label }, i) => (
            <span key={i} className="inline-flex items-center gap-2.5 text-sm font-medium text-neutral-300 whitespace-nowrap">
              <Icon className="h-4 w-4 text-vereda-lime" />
              {label}
              <span className="ml-8 h-1 w-1 rounded-full bg-neutral-600" />
            </span>
          ))}
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-5 sm:px-8 mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4">
        {STATS.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.08} className="rounded-3xl border border-white/5 bg-white/[0.03] p-6">
            <AnimatedNumber value={s.value} suffix={s.suffix} className="font-brand text-4xl sm:text-5xl font-extrabold text-white tabular-nums" />
            <p className="mt-2 text-sm text-neutral-400">{s.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
