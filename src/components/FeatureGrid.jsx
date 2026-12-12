import React, { useRef } from 'react';
import { motion, useMotionTemplate, useMotionValue } from 'framer-motion';
import { WifiOff, CloudSun, Siren, Award, BarChart3, Download } from 'lucide-react';
import Reveal from './Reveal';
import { APP } from '../utils/appTheme';
import ElevationProfile from './ElevationProfile';
import { useTrails } from '../data/TrailsContext';
import { Icon, MI } from './app/AppUi';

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
  // Mirrors the app's Mochi chat screen (dark theme).
  const lines = [
    { me: true, text: 'Is it safe to hike Pasonanca tomorrow morning?' },
    { me: false, text: 'Partly cloudy and about 24°C at the trailhead. Rain gets more likely after 1 PM, so start early and bring a rain jacket.' },
  ];
  return (
    <div className="mt-5 rounded-[20px] p-3" style={{ background: APP.chatBg }} aria-hidden="true">
      <div className="flex items-center gap-2.5">
        <img src="/mochi_chat.png" alt="" className="h-9 w-9 object-contain" />
        <div>
          <p className="text-[15px] font-bold text-white">Chat</p>
          <p className="text-[11px] text-white/70">Ask me about trails, weather, or hiking tips</p>
        </div>
      </div>
      <div className="mt-3 space-y-3">
        {lines.map((l, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 + i * 0.6, duration: 0.4 }}
            className={`flex items-start gap-2 ${l.me ? 'justify-end' : ''}`}
          >
            {!l.me && <img src="/mochi_reply.png" alt="" className="mt-1 h-7 w-7 object-contain" />}
            <span
              className="max-w-[80%] rounded-2xl px-3.5 py-2.5 text-[12.5px] leading-relaxed text-white"
              style={{ background: l.me ? APP.green : APP.panel }}
            >
              {l.text}
            </span>
          </motion.div>
        ))}
      </div>
      <div className="mt-3 flex items-center gap-2 rounded-3xl px-3 py-2" style={{ background: APP.panel }}>
        <span className="flex-1 truncate text-[12px] text-white/55">i.e., &apos;What trails are near me?&apos;</span>
        <Icon d={MI.mic} size={18} color="#fff" />
        <span className="flex h-7 w-7 items-center justify-center rounded-full" style={{ background: APP.green }}>
          <Icon d={MI.send} size={14} color="#fff" />
        </span>
      </div>
    </div>
  );
}

function SosSheet() {
  // Mirrors the app's Emergency SOS sheet.
  return (
    <div className="mt-5 rounded-[20px] p-3" style={{ background: APP.card }} aria-hidden="true">
      <div className="mx-auto h-1 w-9 rounded-full bg-neutral-600" />
      <p className="mt-2 text-[15px] font-bold text-white">Emergency SOS</p>
      <div className="mt-2 rounded-2xl p-3" style={{ background: APP.pill }}>
        <p className="text-[10.5px] font-medium" style={{ color: APP.muted }}>Your location  ·  tap to copy</p>
        <p className="mt-0.5 font-mono text-[13px] font-semibold text-white">6.98214, 122.07163</p>
        <p className="mt-0.5 text-[11px]" style={{ color: APP.muted }}>Pasonanca Watershed Ridge  ·  12 m off trail</p>
      </div>
      <span className="mt-2 flex h-10 items-center justify-center gap-2 rounded-2xl text-[13px] font-bold text-white" style={{ background: APP.red }}>
        <Icon d={MI.sms} size={16} color="#fff" /> Send SOS via SMS
      </span>
      <span className="mt-2 flex h-10 items-center justify-center gap-2 rounded-2xl text-[13px] font-semibold text-white" style={{ background: APP.pill }}>
        <Icon d={MI.share} size={16} color="#fff" /> Share location
      </span>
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

function ProfilePreview() {
  // The trail with the biggest climb, drawn with the same slope colours as the app.
  const { trails } = useTrails();
  const t = trails.filter((x) => x.profile).sort((a, b) => b.elevationM - a.elevationM)[0];
  if (!t) return <div className="mt-5 h-[104px] animate-pulse rounded-2xl bg-white/[0.04]" />;
  return (
    <div className="mt-5 rounded-2xl p-3" style={{ background: APP.bg }}>
      <p className="mb-2 truncate text-[11px] font-semibold text-neutral-300">{t.name}</p>
      <ElevationProfile id={`feat-${t.id}`} values={t.profile} totalKm={t.distanceKm} height={80} mono />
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
                    Ask Mochi about trails, weather, or hiking tips, by typing or by voice.
                  </p>
                  <MochiChat />
                </div>
                <div className="sm:col-span-2 flex items-end justify-center">
                  {/* The app's empty-state art (assets/images/empty_state_mascot.png), resized to WebP. */}
                  <motion.img
                    src="/mochi_explorer.webp"
                    alt="Mochi, the Vereda monkey mascot, looking through a magnifying glass"
                    width="520"
                    height="605"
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
                One tap on the Navigate screen shows your exact coordinates, ready to send by SMS or share.
              </p>
              <SosSheet />
            </SpotlightCard>
          </Reveal>

          <Reveal className="md:col-span-2" delay={0.12}>
            <SpotlightCard className="h-full">
              <IconBadge icon={BarChart3} />
              <h3 className="mt-5 text-lg font-bold text-white">Elevation profiles</h3>
              <p className="mt-2 text-sm text-neutral-400 leading-relaxed">
                See every climb and descent before you go, with DEM-refined stats after you finish.
              </p>
              <ProfilePreview />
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
