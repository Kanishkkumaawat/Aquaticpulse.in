import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WorldMapClient from './components/WorldMapClient';

export default function WorldMapPage() {
  return (
    <main className="min-h-screen bg-background flex flex-col">
      <Header />
      <div className="flex-1 pt-16 lg:pt-20 flex flex-col">
        <WorldMapClient />
      </div>
      <Footer />
    </main>
  );
}