import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { LEGAL_DOCS } from '../data/veredaData';

export default function LegalModal({ docKey, onClose }) {
  const doc = docKey ? LEGAL_DOCS[docKey] : null;

  useEffect(() => {
    if (!doc) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [doc, onClose]);

  return (
    <AnimatePresence>
      {doc && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl max-h-[82vh] rounded-3xl border border-vereda-darkBorder bg-vereda-darkSurface shadow-2xl shadow-black/60 flex flex-col overflow-hidden"
          >
            <div className="px-6 py-5 border-b border-vereda-darkBorder flex items-start justify-between gap-4">
              <div>
                <h2
                  id="legal-modal-title"
                  className="text-xl font-bold text-white"
                >
                  {doc.title}
                </h2>
                <p className="text-xs text-neutral-400 mt-0.5">{doc.updated}</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="h-8 w-8 rounded-full border border-vereda-darkBorder bg-vereda-dark flex items-center justify-center text-neutral-300 hover:border-vereda-green hover:text-white transition-colors shrink-0"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="px-6 py-5 overflow-y-auto space-y-5 text-sm text-neutral-400 leading-relaxed">
              <p className="text-neutral-200">{doc.intro}</p>
              {doc.sections.map((section) => (
                <div key={section.heading} className="space-y-1.5">
                  <h3 className="text-sm font-bold text-white">
                    {section.heading}
                  </h3>
                  <p>{section.body}</p>
                </div>
              ))}
            </div>

            <div className="px-6 py-4 border-t border-vereda-darkBorder bg-vereda-dark flex justify-end">
              <button
                type="button"
                onClick={onClose}
                className="rounded-full bg-vereda-green hover:bg-vereda-greenHover text-white text-xs font-semibold px-5 py-2.5 transition-colors"
              >
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}