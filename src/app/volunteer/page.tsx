import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import VolunteerForm from './components/VolunteerForm';

export default function VolunteerPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <div className="pt-20 lg:pt-24">
        <VolunteerForm />
      </div>
      <Footer />
    </main>
  );
}
