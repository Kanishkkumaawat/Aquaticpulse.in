'use client';
import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import {
  ArrowLeft,
  MapPin,
  Globe,
  AlertTriangle,
  Shield,
  Zap,
  Info,
  Fish,
  Droplets,
  ChevronRight,
} from 'lucide-react';
import AppImage from '@/components/ui/AppImage';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { ALL_SPECIES } from '../data/speciesData';

const STATUS_BADGE_CLASS: Record<string, string> = {
  'Critically Endangered': 'bg-red-500/20 text-red-400 border border-red-500/30',
  'Endangered': 'bg-orange-500/20 text-orange-400 border border-orange-500/30',
  'Vulnerable': 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30',
  'Near Threatened': 'bg-teal-500/20 text-teal-400 border border-teal-500/30',
  'Least Concern': 'bg-green-500/20 text-green-400 border border-green-500/30',
};

const STATUS_DOT: Record<string, string> = {
  'Critically Endangered': 'bg-red-500',
  'Endangered': 'bg-orange-500',
  'Vulnerable': 'bg-yellow-500',
  'Near Threatened': 'bg-teal-500',
  'Least Concern': 'bg-green-500',
};

// Dynamically import the species map to avoid SSR issues
const SpeciesMap = dynamic(() => import('../components/SpeciesMap'), { ssr: false });

export default function SpeciesDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = params?.id as string;

  const species = ALL_SPECIES.find((s) => s.id === id);

  useEffect(() => {
    if (!species) {
      router.replace('/marine-species-page');
    }
  }, [species, router]);

  if (!species) return null;

  const dotClass = STATUS_DOT[species.status] || 'bg-green-500';
  const badgeClass = STATUS_BADGE_CLASS[species.status] || 'bg-green-500/20 text-green-400 border border-green-500/30';

  return (
    <main className="min-h-screen bg-background">
      <Header />

      {/* Hero */}
      <div className="relative h-[420px] lg:h-[520px] overflow-hidden">
        <AppImage
          src={species.image}
          alt={species.imageAlt}
          fill
          className="object-cover"
          sizes="100vw"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-background/10" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-transparent to-transparent" />

        {/* Back button */}
        <div className="absolute top-6 left-6">
          <Link
            href="/marine-species-page"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-black/40 backdrop-blur-sm border border-white/10 text-white/80 hover:text-white hover:bg-black/60 transition-all text-sm font-600"
            style={{ fontWeight: 600 }}
          >
            <ArrowLeft size={14} />
            All Species
          </Link>
        </div>

        {/* Hero content */}
        <div className="absolute bottom-0 left-0 right-0 px-6 lg:px-12 pb-10">
          <div className="max-w-screen-xl mx-auto">
            <div className="flex items-center gap-3 mb-3">
              <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-700 uppercase tracking-wider ${badgeClass}`} style={{ fontWeight: 700 }}>
                <span className={`w-1.5 h-1.5 rounded-full ${dotClass} animate-pulse`} />
                {species.status}
              </span>
            </div>
            <h1 className="text-4xl lg:text-6xl font-800 text-white mb-1" style={{ fontWeight: 800 }}>
              {species.name}
            </h1>
            <p className="text-primary text-lg italic mb-2">{species.scientific}</p>
            <div className="flex flex-wrap items-center gap-4 text-sm text-white/60">
              <span className="flex items-center gap-1.5">
                <MapPin size={13} className="text-primary" />
                {species.habitat}
              </span>
              <span className="flex items-center gap-1.5">
                <Globe size={13} className="text-secondary" />
                {species.region}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-screen-xl mx-auto px-6 lg:px-12 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

          {/* Left column — main info */}
          <div className="lg:col-span-2 space-y-8">

            {/* Description */}
            {species.description && (
              <section>
                <h2 className="text-xl font-700 text-foreground mb-4 flex items-center gap-2" style={{ fontWeight: 700 }}>
                  <Info size={18} className="text-primary" />
                  About this Species
                </h2>
                <p className="text-muted-foreground leading-relaxed text-base">{species.description}</p>
              </section>
            )}

            {/* Threats */}
            {species.threats && species.threats.length > 0 && (
              <section>
                <h2 className="text-xl font-700 text-foreground mb-4 flex items-center gap-2" style={{ fontWeight: 700 }}>
                  <AlertTriangle size={18} className="text-red-400" />
                  Key Threats
                </h2>
                <div className="space-y-2">
                  {species.threats.map((threat, i) => (
                    <div key={`threat-${i}`} className="flex items-start gap-3 p-3 rounded-xl bg-red-500/5 border border-red-500/10">
                      <ChevronRight size={14} className="text-red-400 flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-foreground/80">{threat}</span>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Interesting Facts */}
            {species.facts && species.facts.length > 0 && (
              <section>
                <h2 className="text-xl font-700 text-foreground mb-4 flex items-center gap-2" style={{ fontWeight: 700 }}>
                  <Zap size={18} className="text-yellow-400" />
                  Interesting Facts
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {species.facts.map((fact, i) => (
                    <div key={`fact-${i}`} className="p-4 rounded-xl bg-card border border-border">
                      <div className="flex items-start gap-3">
                        <span className="text-primary font-800 text-lg leading-none" style={{ fontWeight: 800 }}>
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        <p className="text-sm text-muted-foreground leading-relaxed">{fact}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Related Pollution */}
            {species.relatedPollution && species.relatedPollution.length > 0 && (
              <section>
                <h2 className="text-xl font-700 text-foreground mb-4 flex items-center gap-2" style={{ fontWeight: 700 }}>
                  <Droplets size={18} className="text-blue-400" />
                  Related Pollution Impacts
                </h2>
                <div className="flex flex-wrap gap-2">
                  {species.relatedPollution.map((p, i) => (
                    <span
                      key={`pollution-${i}`}
                      className="px-3 py-1.5 rounded-full text-xs font-600 bg-blue-500/10 text-blue-400 border border-blue-500/20"
                      style={{ fontWeight: 600 }}
                    >
                      {p}
                    </span>
                  ))}
                </div>
              </section>
            )}

            {/* Protection Methods */}
            {species.protectionMethods && species.protectionMethods.length > 0 && (
              <section>
                <h2 className="text-xl font-700 text-foreground mb-4 flex items-center gap-2" style={{ fontWeight: 700 }}>
                  <Shield size={18} className="text-green-400" />
                  Protection Methods
                </h2>
                <div className="space-y-2">
                  {species.protectionMethods.map((method, i) => (
                    <div key={`method-${i}`} className="flex items-start gap-3 p-3 rounded-xl bg-green-500/5 border border-green-500/10">
                      <ChevronRight size={14} className="text-green-400 flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-foreground/80">{method}</span>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Where They Are Found — Map */}
            {species.foundLocations && species.foundLocations.length > 0 && (
              <section>
                <h2 className="text-xl font-700 text-foreground mb-4 flex items-center gap-2" style={{ fontWeight: 700 }}>
                  <MapPin size={18} className="text-primary" />
                  Where They Are Mostly Found
                </h2>
                <div className="rounded-2xl overflow-hidden border border-border" style={{ height: '380px' }}>
                  <SpeciesMap locations={species.foundLocations} speciesName={species.name} />
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {species.foundLocations.map((loc, i) => (
                    <span
                      key={`loc-${i}`}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-600 bg-primary/10 text-primary border border-primary/20"
                      style={{ fontWeight: 600 }}
                    >
                      <MapPin size={10} />
                      {loc.label}
                    </span>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Right column — stats sidebar */}
          <div className="space-y-6">

            {/* Quick Stats */}
            <div className="rounded-2xl bg-card border border-border p-6">
              <h3 className="text-base font-700 text-foreground mb-5 flex items-center gap-2" style={{ fontWeight: 700 }}>
                <Fish size={16} className="text-primary" />
                Quick Stats
              </h3>
              <div className="space-y-4">
                {[
                  { label: 'Population', value: species.population },
                  { label: 'Lifespan', value: species.lifespan },
                  { label: 'Size', value: species.size },
                  { label: 'Weight', value: species.weight },
                  { label: 'Diet', value: species.diet },
                  { label: 'Habitat', value: species.habitat },
                  { label: 'Region', value: species.region },
                ].filter((item) => item.value).map((item) => (
                  <div key={item.label} className="flex flex-col gap-0.5">
                    <span className="text-xs text-muted-foreground uppercase tracking-wider font-600" style={{ fontWeight: 600 }}>
                      {item.label}
                    </span>
                    <span className="text-sm text-foreground font-500" style={{ fontWeight: 500 }}>
                      {item.value}
                    </span>
                    <div className="h-px bg-border mt-2" />
                  </div>
                ))}
              </div>
            </div>

            {/* Conservation Status Card */}
            <div className={`rounded-2xl p-6 border ${badgeClass.includes('red') ? 'bg-red-500/5 border-red-500/20' : badgeClass.includes('orange') ? 'bg-orange-500/5 border-orange-500/20' : badgeClass.includes('yellow') ? 'bg-yellow-500/5 border-yellow-500/20' : badgeClass.includes('teal') ? 'bg-teal-500/5 border-teal-500/20' : 'bg-green-500/5 border-green-500/20'}`}>
              <h3 className="text-base font-700 text-foreground mb-3" style={{ fontWeight: 700 }}>
                Conservation Status
              </h3>
              <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-700 ${badgeClass}`} style={{ fontWeight: 700 }}>
                <span className={`w-2 h-2 rounded-full ${dotClass} animate-pulse`} />
                {species.status}
              </div>
              <p className="text-xs text-muted-foreground mt-3 leading-relaxed">
                {species.status === 'Critically Endangered' && 'Facing an extremely high risk of extinction in the wild.'}
                {species.status === 'Endangered' && 'Facing a very high risk of extinction in the wild.'}
                {species.status === 'Vulnerable' && 'Facing a high risk of extinction in the wild.'}
                {species.status === 'Near Threatened' && 'Close to qualifying for a threatened category.'}
                {species.status === 'Least Concern' && 'Does not qualify for a threatened category at present.'}
              </p>
            </div>

            {/* Related Species */}
            <div className="rounded-2xl bg-card border border-border p-6">
              <h3 className="text-base font-700 text-foreground mb-4" style={{ fontWeight: 700 }}>
                Related Species
              </h3>
              <div className="space-y-3">
                {ALL_SPECIES
                  .filter((s) => s.id !== species.id && (s.status === species.status || s.region === species.region))
                  .slice(0, 3)
                  .map((related) => (
                    <Link
                      key={related.id}
                      href={`/marine-species-page/${related.id}`}
                      className="flex items-center gap-3 p-2 rounded-xl hover:bg-muted/30 transition-colors group"
                    >
                      <div className="relative w-12 h-12 rounded-xl overflow-hidden flex-shrink-0">
                        <AppImage
                          src={related.image}
                          alt={related.imageAlt}
                          fill
                          className="object-cover"
                          sizes="48px"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-600 text-foreground group-hover:text-primary transition-colors truncate" style={{ fontWeight: 600 }}>
                          {related.name}
                        </p>
                        <p className="text-xs text-muted-foreground truncate">{related.status}</p>
                      </div>
                      <ChevronRight size={14} className="text-muted-foreground group-hover:text-primary transition-colors flex-shrink-0" />
                    </Link>
                  ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
