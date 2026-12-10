import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import VeredaLogo from './VeredaLogo';
import { LEGAL_DOCS } from '../data/veredaData';

// Standalone /privacy and /terms pages. The mobile app links straight here.
export default function LegalPage({ docKey }) {
  const doc = LEGAL_DOCS[docKey];
  const other = docKey === 'privacy' ? 'terms' : 'privacy';

  useEffect(() => {
    document.title = `${doc.title} · Vereda`;
  }, [doc]);

  return (
    <div className="min-h-screen bg-vereda-dark text-white">
      <header className="sticky top-0 z-10 border-b border-vereda-darkBorder bg-vereda-dark/85 backdrop-blur">
        <div className="max-w-3xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
          <a href="/" aria-label="Vereda home">
            <VeredaLogo size="sm" />
          </a>
          <a
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-300 hover:text-white transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Vereda
          </a>
        </div>
      </header>

      <motion.main
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-3xl mx-auto px-5 sm:px-8 py-12 sm:py-16"
      >
        <span className="eyebrow">Legal</span>
        <h1 className="mt-4 text-3xl sm:text-4xl font-bold tracking-tight">{doc.title}</h1>
        <p className="mt-2 text-sm text-neutral-400">{doc.updated}</p>

        <p className="mt-8 text-base text-neutral-200 leading-relaxed">{doc.intro}</p>

        <div className="mt-8 space-y-4">
          {doc.sections.map((section) => (
            <section
              key={section.heading}
              className="rounded-2xl border border-vereda-darkBorder bg-vereda-darkSurface p-5 sm:p-6"
            >
              <h2 className="text-base font-bold text-white">{section.heading}</h2>
              <p className="mt-2 text-sm text-neutral-400 leading-relaxed">{section.body}</p>
            </section>
          ))}
        </div>
      </motion.main>

      <footer className="border-t border-vereda-darkBorder py-8">
        <div className="max-w-3xl mx-auto px-5 sm:px-8 flex flex-wrap items-center justify-between gap-4 text-xs text-neutral-400">
          <span>© {new Date().getFullYear()} Vereda</span>
          <div className="flex gap-5">
            <a href="/" className="hover:text-white transition-colors">Home</a>
            <a href={`/${other}`} className="hover:text-white transition-colors">
              {LEGAL_DOCS[other].title}
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
