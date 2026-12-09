import React, { useRef } from 'react';
import { motion, useMotionTemplate, useMotionValue } from 'framer-motion';
import { WifiOff, CloudSun, Siren, Award, BarChart3, Download } from 'lucide-react';
import Reveal from './Reveal';

function SpotlightCard({ className = '', children }) {
  const ref = useRef(null);
  const x = useMotionValue(-200);
  const y = useMotionValue(-200);
  const bg = useMotionTemplate`radial-gradient(420px circle at ${x}px ${y}px, rgba(168,209,122,0.14), transparent 65%)`;

  return (
    <motion.div
      ref={ref}
      onMouseMove={(e) => {
        const r = ref.current.getBoundingClientRect();
        x.set(e.clientX - r.left);
        y.set(e.clientY - r.top);
      }}
      onMouseLeave={() => {
        x.set(-200);
        y.set(-200);
      }}
      whileHover={{ y: -4 }}
      transition={{ type: 'spring', stiffness: 300, damping: 24 }}
      className={`group relative overflow-hidden rounded-[28px] border border-white/[0.07] bg-[#161718] p-6 sm:p-7 ${className}`}
    >
      <motion.div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: bg }} />
      <div className="relative h-full">{children}</div>
    </motion.div>
  );
}

function IconBadge({ icon: Icon, tone = 'green' }) {
  const tones = {
    green: 'bg-vereda-green/20 text-vereda-lime',
    amber: 'bg-vereda-trail/15 text-vereda-trail',
    red: 'bg-[#E5484D]/15 text-[#ff6b70]',
  };
  return (
    <span className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl ${tones[tone]}`}>
      <Icon className="h-5 w-5" />
    </span>
  );
}

function OfflineVisual() {
  return (
    <div className="mt-6 grid grid-cols-6 gap-1.5" aria-hidden="true">
      {Array.from({ length: 18 }).map((_, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0.1, scale: 0.85 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.25 + i * 0.05, duration: 0.4 }}
          className="aspect-square rounded-md bg-gradient-to-br from-vereda-green/50 to-vereda-moss/40 border border-vereda-lime/10"
        />
      ))}
    </div>
  );
}

function MochiChat() {
  const lines = [
    { me: true, text: 'Is it safe to hike Pasonanca tomorrow morning?' },
    { me: false, text: 'Partly cloudy, 24°C at the trailhead. Rain chance rises after 1 PM, so an early start is best. 🌤️' },
  ];
  return (
    <div className="mt-5 space-y-2.5" aria-hidden="true">
      {lines.map((l, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 10, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 + i * 0.6, duration: 0.4 }}
          className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed ${
            l.me ? 'ml-auto bg-vereda-green text-white rounded-br-md' : 'bg-white/[0.06] text-neutral-200 rounded-bl-md'
          }`}
        >
          {l.text}
        </motion.div>
      ))}
    </div>
  );
}

function BadgeRow() {
  return (
    <div className="mt-6 flex -space-x-2" aria-hidden="true">
      {['#A8D17A', '#F2A541', '#7CC4E8', '#E5484D', '#C7A6F5'].map((c, i) => (
        <motion.span
          key={c}
          initial={{ opacity: 0, y: 12, rotate: -20 }}
          whileInView={{ opacity: 1, y: 0, rotate: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 + i * 0.08, type: 'spring', stiffness: 260, damping: 16 }}
          className="h-11 w-11 rounded-full border-2 border-[#161718] flex items-center justify-center"
          style={{ background: `radial-gradient(circle at 30% 30%, ${c}, ${c}55)` }}
        >
          <Award className="h-5 w-5 text-black/60" />
        </motion.span>
      ))}
      <span className="h-11 w-11 rounded-full border-2 border-[#161718] bg-white/10 flex items-center justify-center text-[11px] font-bold text-neutral-300">
        +35
      </span>
    </div>
  );
}

export default function FeatureGrid() {
  return (
    <section id="features" className="relative py-20 sm:py-28">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <Reveal className="max-w-2xl space-y-4">
          <span className="eyebrow">Everything on the trail</span>
          <h2 className="section-title">
            One app from <span className="text-gradient">trailhead to summit.</span>
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-4 md:grid-cols-6">
          <Reveal className="md:col-span-3 lg:col-span-2" delay={0}>
            <SpotlightCard className="h-full">
              <IconBadge icon={WifiOff} />
              <h3 className="mt-5 text-lg font-bold text-white">Offline map areas</h3>
              <p className="mt-2 text-sm text-neutral-400 leading-relaxed">
                Download a trail's map tiles before you leave signal behind. GPS logging keeps working with no connection.
              </p>
              <OfflineVisual />
            </SpotlightCard>
          </Reveal>

          <Reveal className="md:col-span-3 lg:col-span-4" delay={0.06}>
            <SpotlightCard className="h-full">
              <div className="grid sm:grid-cols-5 gap-6 h-full">
                <div className="sm:col-span-3">
                  <IconBadge icon={CloudSun} tone="amber" />
                  <h3 className="mt-5 text-lg font-bold text-white">Mochi AI trail assistant</h3>
                  <p className="mt-2 text-sm text-neutral-400 leading-relaxed">
                    Ask about trail conditions, gear, and localized weather. Mochi answers with live forecasts for the trailhead you picked.
                  </p>
                  <MochiChat />
                </div>
                <div className="sm:col-span-2 flex items-end justify-center">
                  <motion.img
                    src="/mochi_chat.png"
                    alt="Mochi, the Vereda monkey mascot"
                    loading="lazy"
                    initial={{ opacity: 0, y: 30, rotate: -6 }}
                    whileInView={{ opacity: 1, y: 0, rotate: 0 }}
                    viewport={{ once: true }}
                    transition={{ type: 'spring', stiffness: 120, damping: 14, delay: 0.2 }}
                    className="w-40 sm:w-full max-w-[200px] drop-shadow-[0_20px_40px_rgba(93,122,68,0.45)]"
                  />
                </div>
              </div>
            </SpotlightCard>
          </Reveal>

          <Reveal className="md:col-span-2" delay={0.08}>
            <SpotlightCard className="h-full">
              <IconBadge icon={Siren} tone="red" />
              <h3 className="mt-5 text-lg font-bold text-white">Emergency SOS</h3>
              <p className="mt-2 text-sm text-neutral-400 leading-relaxed">
                Share your exact location with your emergency contacts in one press when something goes wrong.
              </p>
            </SpotlightCard>
          </Reveal>

          <Reveal className="md:col-span-2" delay={0.12}>
            <SpotlightCard className="h-full">
              <IconBadge icon={BarChart3} />
              <h3 className="mt-5 text-lg font-bold text-white">Elevation profiles</h3>
              <p className="mt-2 text-sm text-neutral-400 leading-relaxed">
                See every climb and descent before you go, with DEM-refined stats after you finish.
              </p>
            </SpotlightCard>
          </Reveal>

          <Reveal className="md:col-span-2" delay={0.16}>
            <SpotlightCard className="h-full">
              <IconBadge icon={Award} tone="amber" />
              <h3 className="mt-5 text-lg font-bold text-white">Badges & stories</h3>
              <p className="mt-2 text-sm text-neutral-400 leading-relaxed">
                Earn 40 badges and share 9:16 route cards to Facebook and Instagram Stories.
              </p>
              <BadgeRow />
            </SpotlightCard>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="mt-4">
          <a
            href="#download"
            className="group flex items-center justify-between gap-4 rounded-[28px] border border-white/[0.07] bg-gradient-to-r from-vereda-green/25 via-vereda-green/10 to-transparent px-6 py-5 sm:px-7 hover:border-vereda-lime/40 transition-colors"
          >
            <span className="text-sm sm:text-base font-semibold text-white">
              Save hikes and trail runs to your profile, and keep every route in the cloud.
            </span>
            <Download className="h-5 w-5 shrink-0 text-vereda-lime transition-transform group-hover:translate-y-0.5" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
