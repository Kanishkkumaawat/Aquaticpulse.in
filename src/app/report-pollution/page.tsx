import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ReportPollutionForm from './components/ReportPollutionForm';

export default function ReportPollutionPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <div className="pt-20 lg:pt-24">
        <ReportPollutionForm />
      </div>
      <Footer />
    </main>
  );
}