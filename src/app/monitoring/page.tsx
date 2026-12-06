import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import MonitoringClient from './components/MonitoringClient';

export const metadata = {
  title: 'Live Ocean Intelligence Dashboard — AquaticPulse',
  description: 'Real-time environmental monitoring: air quality, ocean conditions, water temperature, wind speed, wave height, marine ecosystem health, and live environmental alerts.',
};

export default function MonitoringPage() {
  return (
    <main className="min-h-screen bg-background flex flex-col">
      <Header />
      <div className="flex-1 pt-16 lg:pt-20">
        <MonitoringClient />
      </div>
      <Footer />
    </main>
  );
}
