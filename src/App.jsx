import React, { useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import StatsStrip from './components/StatsStrip';
import TrailExplorer from './components/TrailExplorer';
import NavigationShowcase from './components/NavigationShowcase';
import FeatureGrid from './components/FeatureGrid';
import CommunitySection from './components/CommunitySection';
import AboutSection from './components/AboutSection';
import CtaSection from './components/CtaSection';
import Footer from './components/Footer';
import LegalModal from './components/LegalModal';
import ScrollProgress from './components/ScrollProgress';
import { TrailsProvider } from './data/TrailsContext';

export default function App() {
  const [unitSystem, setUnitSystem] = useState('metric');
  const [activeLegal, setActiveLegal] = useState(null);

  return (
    <TrailsProvider>
    <div className="relative min-h-screen bg-vereda-dark text-white overflow-x-clip">
      <ScrollProgress />
      <Navbar />
      <main>
        <HeroSection />
        <StatsStrip />
        <TrailExplorer unitSystem={unitSystem} onUnitSystemChange={setUnitSystem} />
        <NavigationShowcase unitSystem={unitSystem} />
        <FeatureGrid />
        <CommunitySection unitSystem={unitSystem} />
        <AboutSection />
        <CtaSection />
      </main>
      <Footer onOpenLegal={setActiveLegal} />
      <LegalModal docKey={activeLegal} onClose={() => setActiveLegal(null)} />
    </div>
    </TrailsProvider>
  );
}
