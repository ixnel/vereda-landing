import React from 'react';
import VeredaLogo from './VeredaLogo';
import { NAV_LINKS } from '../data/veredaData';

export default function Footer({ onOpenLegal }) {
  return (
    <footer className="border-t border-vereda-darkBorder py-10">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="space-y-1.5">
          <VeredaLogo size="sm" />
          <p className="text-xs text-neutral-400">
            Trail navigation, localized weather, and community hike coordination for Zamboanga City.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-xs font-medium text-neutral-400">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="hover:text-white transition-colors"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => onOpenLegal('privacy')}
            className="hover:text-white transition-colors"
          >
            Privacy Policy
          </button>
          <button
            type="button"
            onClick={() => onOpenLegal('terms')}
            className="hover:text-white transition-colors"
          >
            Terms of Service
          </button>
          <span>© {new Date().getFullYear()} Vereda</span>
        </div>
      </div>
    </footer>
  );
}