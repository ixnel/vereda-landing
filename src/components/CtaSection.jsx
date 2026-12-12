import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Smartphone } from 'lucide-react';
import { EASE } from './Reveal';

function Contours() {
  const paths = Array.from({ length: 9 }).map((_, i) => {
    const r = 60 + i * 46;
    return `M ${-40} ${260 - i * 8} C ${200 - i * 10} ${140 - r * 0.3}, ${420 + i * 14} ${380 + r * 0.2}, ${1040} ${200 + i * 12}`;
  });
  return (
    <svg viewBox="0 0 1000 420" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden="true">
      {paths.map((d, i) => (
        <motion.path
          key={i}
          d={d}
          fill="none"
          stroke="#A8D17A"
          strokeOpacity={0.08 + i * 0.012}
          strokeWidth="1.2"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 2.2, delay: i * 0.12, ease: EASE }}
        />
      ))}
    </svg>
  );
}

export default function CtaSection() {
  return (
    <section id="download" className="py-20 sm:py-28">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 30 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: EASE }}
          className="relative overflow-hidden rounded-[36px] border border-white/10 bg-gradient-to-br from-vereda-moss via-[#1b2416] to-[#121212] px-6 py-14 sm:p-16"
        >
          <Contours />
          <div className="relative grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-8 space-y-6 text-center lg:text-left">
              <h2 className="font-brand text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.05]">
                Ready for your <span className="text-gradient">next hike?</span>
              </h2>
              <p className="text-sm sm:text-base text-neutral-300 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                Get Vereda on Android to explore verified Zamboanga City trails, navigate offline in 2D or 3D, check trail weather with Mochi, and join organized group hikes.
              </p>
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-1">
                <motion.a
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  href="/download"
                  className="group inline-flex items-center gap-2 rounded-full bg-white text-black text-sm font-semibold px-7 py-3.5"
                >
                  Download APK for Android
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </motion.a>
                <span className="inline-flex items-center gap-1.5 text-xs text-neutral-400">
                  <Smartphone className="h-3.5 w-3.5" /> Android 8.0 or newer · 163 MB
                </span>
              </div>
              {/* On a computer, scan to get the APK straight onto your phone. */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: 0.25, ease: EASE }}
                className="hidden lg:inline-flex items-center gap-4 rounded-2xl border border-white/10 bg-black/25 p-3 pr-5 backdrop-blur-sm"
              >
                <img
                  src="/qr-download.svg"
                  alt="QR code linking to veredaofficial.com/download"
                  width="88"
                  height="88"
                  className="h-[88px] w-[88px] rounded-xl bg-white p-1.5"
                />
                <div className="text-left">
                  <p className="text-sm font-semibold text-white">On a computer?</p>
                  <p className="mt-0.5 text-xs text-neutral-400 leading-relaxed">
                    Scan with your phone's camera
                    <br />
                    to download Vereda.
                  </p>
                </div>
              </motion.div>
            </div>
            <div className="lg:col-span-4 flex justify-center">
              {/* The app's onboarding art (assets/images/onboard_2.png), resized to WebP. */}
              <motion.img
                src="/mochi_phone.webp"
                alt="Mochi, the Vereda hiking monkey, holding a phone with Vereda's trail navigation"
                width="760"
                height="885"
                loading="lazy"
                initial={{ opacity: 0, y: 30, scale: 0.92 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ type: 'spring', stiffness: 110, damping: 14, delay: 0.2 }}
                className="w-56 sm:w-72 h-auto drop-shadow-[0_30px_60px_rgba(0,0,0,0.5)]"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
