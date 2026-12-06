import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroSection from './components/HeroSection';
import MissionSection from './components/MissionSection';
import StatsSection from './components/StatsSection';
import SpeciesPreviewSection from './components/SpeciesPreviewSection';
import TechnologySection from './components/TechnologySection';
import PollutionSection from './components/PollutionSection';
import NewsSection from './components/NewsSection';
import CtaSection from './components/CtaSection';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background overflow-x-hidden">
      <Header />
      <HeroSection />
      <MissionSection />
      <StatsSection />
      <SpeciesPreviewSection />
      <TechnologySection />
      <PollutionSection />
      <NewsSection />
      <CtaSection />
      <Footer />
    </main>
  );
}