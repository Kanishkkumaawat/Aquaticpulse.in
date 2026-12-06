import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import MarineSpeciesClient from './components/MarineSpeciesClient';

export default function MarineSpeciesPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <div className="pt-20 lg:pt-24">
        <MarineSpeciesClient />
      </div>
      <Footer />
    </main>
  );
}