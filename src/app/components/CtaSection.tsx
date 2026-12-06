import React from 'react';
import Link from 'next/link';
import { Search, AlertTriangle, MapPin } from 'lucide-react';

export default function CtaSection() {
  return (
    <section className="py-24 lg:py-32 bg-background">
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-10">
        <div className="relative rounded-3xl overflow-hidden glass-card border border-primary/20 p-12 lg:p-20 text-center glow-cyan">
          {/* Background decoration */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5 pointer-events-none" />
          <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-primary/5 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full bg-secondary/5 blur-3xl pointer-events-none" />

          <div className="relative z-10">
            <span
              className="text-xs font-700 tracking-widest uppercase text-primary block mb-4"
              style={{ fontWeight: 700 }}
            >
              Join the Movement
            </span>
            <h2
              className="text-4xl lg:text-6xl font-800 text-foreground mb-6 leading-tight"
              style={{ fontWeight: 800 }}
            >
              The Ocean Needs{' '}
              <span className="text-gradient-cyan">Your Voice</span>
            </h2>
            <p className="text-muted-foreground text-lg lg:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
              Every pollution report filed, every species discovered, every volunteer hour contributed — it all adds up to a healthier ocean for the next generation.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/marine-species-page"
                className="btn-primary flex items-center gap-2.5 px-8 py-4 rounded-full text-base font-700 w-full sm:w-auto justify-center"
                style={{ fontWeight: 700 }}
              >
                <Search size={18} />
                Explore Species
              </Link>
              <Link
                href="/world-map-page"
                className="btn-ghost flex items-center gap-2.5 px-8 py-4 rounded-full text-base font-600 w-full sm:w-auto justify-center"
                style={{ fontWeight: 600 }}
              >
                <MapPin size={18} />
                View Ocean Map
              </Link>
              <Link
                href="#report"
                className="flex items-center gap-2.5 px-8 py-4 rounded-full text-base font-600 text-muted-foreground hover:text-foreground transition-colors w-full sm:w-auto justify-center"
                style={{ fontWeight: 600 }}
              >
                <AlertTriangle size={18} />
                Report Pollution
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}