'use client';
import React, { useState, useMemo } from 'react';
import { Search, MapPin, Globe } from 'lucide-react';
import Link from 'next/link';
import AppImage from '@/components/ui/AppImage';
import { ALL_SPECIES } from '../data/speciesData';

type StatusFilter = 'All' | 'Critically Endangered' | 'Endangered' | 'Vulnerable' | 'Near Threatened' | 'Least Concern';

const STATUS_FILTERS: StatusFilter[] = [
  'All',
  'Critically Endangered',
  'Endangered',
  'Vulnerable',
  'Near Threatened',
  'Least Concern',
];

const STATUS_BADGE_CLASS: Record<string, string> = {
  'Critically Endangered': 'species-badge-critical',
  'Endangered': 'species-badge-endangered',
  'Vulnerable': 'species-badge-vulnerable',
  'Near Threatened': 'species-badge-near',
  'Least Concern': 'species-badge-least',
};

const STATUS_FILTER_ACTIVE: Record<string, string> = {
  'All': 'bg-primary text-primary-foreground border-primary',
  'Critically Endangered': 'bg-red-500/80 text-white border-red-500',
  'Endangered': 'bg-orange-500/80 text-white border-orange-500',
  'Vulnerable': 'bg-yellow-500/80 text-black border-yellow-500',
  'Near Threatened': 'bg-teal-500/80 text-white border-teal-500',
  'Least Concern': 'bg-green-500/80 text-white border-green-500',
};

export default function MarineSpeciesClient() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<StatusFilter>('All');

  const filteredSpecies = useMemo(() => {
    return ALL_SPECIES.filter((sp) => {
      const matchesStatus = activeFilter === 'All' || sp.status === activeFilter;
      const q = searchQuery.toLowerCase();
      const matchesSearch =
        q === '' ||
        sp.name.toLowerCase().includes(q) ||
        sp.scientific.toLowerCase().includes(q) ||
        sp.habitat.toLowerCase().includes(q) ||
        sp.region.toLowerCase().includes(q);
      return matchesStatus && matchesSearch;
    });
  }, [searchQuery, activeFilter]);

  return (
    <div>
      {/* Cinematic Header */}
      <div className="relative min-h-[340px] flex items-end overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1559827291-72ee739d0d9a?w=1600&q=80)' }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#020B18]/40 via-[#020B18]/50 to-[#020B18]" />
        <div className="relative max-w-screen-2xl mx-auto px-6 lg:px-10 pb-12 w-full">
          <span className="text-xs font-700 tracking-widest uppercase text-primary block mb-3" style={{ fontWeight: 700 }}>
            Marine Biodiversity Database
          </span>
          <h1 className="text-5xl lg:text-8xl font-800 text-white italic mb-4" style={{ fontWeight: 800, fontStyle: 'italic' }}>
            Protect
          </h1>
          <p className="text-white/70 text-base lg:text-lg max-w-xl leading-relaxed">
            A comprehensive catalog of 50+ marine species under active AI monitoring.
            <br />Filter by conservation status, habitat, or threat level.
          </p>
        </div>
      </div>

      {/* Search + Filters */}
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-10 py-8">
        <div className="flex flex-col lg:flex-row gap-4 mb-6">
          {/* Search */}
          <div className="relative flex-1 max-w-xl">
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search by name, habitat, or region..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-5 py-3.5 rounded-full bg-card border border-border text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/30 transition-all"
            />
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {STATUS_FILTERS.map((filter) => (
              <button
                key={`filter-chip-${filter}`}
                onClick={() => setActiveFilter(filter)}
                className={`px-4 py-2.5 rounded-full text-sm font-600 border transition-all duration-200 ${
                  activeFilter === filter
                    ? STATUS_FILTER_ACTIVE[filter]
                    : 'bg-card border-border text-muted-foreground hover:text-foreground hover:border-primary/30'
                }`}
                style={{ fontWeight: 600 }}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Count */}
        <div className="mb-6">
          <p className="text-sm text-muted-foreground">
            Showing{' '}
            <span className="text-primary font-700" style={{ fontWeight: 700 }}>
              {filteredSpecies.length}
            </span>{' '}
            species
          </p>
        </div>

        {/* Species Grid */}
        {filteredSpecies.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center mb-4">
              <Search size={28} className="text-muted-foreground" />
            </div>
            <h3 className="text-xl font-700 text-foreground mb-2" style={{ fontWeight: 700 }}>No species found</h3>
            <p className="text-muted-foreground text-sm max-w-sm">
              Try adjusting your search term or selecting a different conservation status filter.
            </p>
            <button
              onClick={() => { setSearchQuery(''); setActiveFilter('All'); }}
              className="mt-5 btn-ghost px-5 py-2.5 rounded-full text-sm font-600"
              style={{ fontWeight: 600 }}
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
            {filteredSpecies.map((species) => (
              <Link
                key={species.id}
                href={`/marine-species-page/${species.id}`}
                className="rounded-3xl overflow-hidden group cursor-pointer border border-border bg-card hover:border-primary/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-primary/10 block"
              >
                {/* Image */}
                <div className="relative aspect-[4/3] overflow-hidden">
                  <AppImage
                    src={species.image}
                    alt={species.imageAlt}
                    fill
                    className="object-cover group-hover:scale-108 transition-transform duration-700"
                    sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card/80 via-transparent to-transparent" />
                  {/* Status Badge */}
                  <div className="absolute top-3 left-3">
                    <span
                      className={`text-xs font-700 px-2.5 py-1 rounded-full uppercase tracking-wider ${STATUS_BADGE_CLASS[species.status] || 'species-badge-least'}`}
                      style={{ fontWeight: 700 }}
                    >
                      {species.status}
                    </span>
                  </div>
                </div>
                {/* Info */}
                <div className="p-5">
                  <h3 className="text-base font-700 text-foreground mb-0.5" style={{ fontWeight: 700 }}>
                    {species.name}
                  </h3>
                  <p className="text-sm text-primary italic mb-3">{species.scientific}</p>
                  <div className="flex flex-col gap-1.5">
                    <div className="flex items-start gap-2 text-xs text-muted-foreground">
                      <MapPin size={11} className="text-primary flex-shrink-0 mt-0.5" />
                      <span className="line-clamp-1">{species.habitat}</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Globe size={11} className="text-secondary flex-shrink-0" />
                      <span className="line-clamp-1">{species.region}</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}