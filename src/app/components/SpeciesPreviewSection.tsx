import React from 'react';
import Link from 'next/link';
import AppImage from '@/components/ui/AppImage';
import { MapPin, Globe, ArrowRight } from 'lucide-react';

const previewSpecies = [
{
  id: 'sp-preview-001',
  name: 'Blue Whale',
  scientific: 'Balaenoptera musculus',
  status: 'Endangered',
  statusClass: 'species-badge-endangered',
  habitat: 'Open Ocean, Polar & Tropical Seas',
  region: 'Global',
  image: "https://images.unsplash.com/photo-1601205836105-51584a56a783",
  imageAlt: 'Massive blue whale swimming near ocean surface with tail visible above deep blue water'
},
{
  id: 'sp-preview-002',
  name: 'Leatherback Sea Turtle',
  scientific: 'Dermochelys coriacea',
  status: 'Vulnerable',
  statusClass: 'species-badge-vulnerable',
  habitat: 'Tropical & Subtropical Oceans',
  region: 'Tropical Oceans',
  image: "https://images.unsplash.com/photo-1696735540751-6031e2d27472",
  imageAlt: 'Large sea turtle gliding through clear turquoise water with sunlight beams filtering from above'
},
{
  id: 'sp-preview-003',
  name: 'Great Hammerhead Shark',
  scientific: 'Sphyrna mokarran',
  status: 'Critically Endangered',
  statusClass: 'species-badge-critical',
  habitat: 'Coastal Tropical Waters',
  region: 'Tropical Coastal',
  image: "https://images.unsplash.com/photo-1607073766544-c39cd621baa7",
  imageAlt: 'Great hammerhead shark swimming in open ocean water showing distinctive hammer-shaped head'
},
{
  id: 'sp-preview-004',
  name: 'Giant Manta Ray',
  scientific: 'Mobula birostris',
  status: 'Endangered',
  statusClass: 'species-badge-endangered',
  habitat: 'Tropical & Subtropical Waters',
  region: 'Tropical Pacific & Indian',
  image: "https://images.unsplash.com/photo-1715818466377-64490aed1e65",
  imageAlt: 'Giant manta ray soaring gracefully through deep blue ocean water with sunlight rays from above'
}];


export default function SpeciesPreviewSection() {
  return (
    <section className="py-24 lg:py-32 bg-background">
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div>
            <span
              className="text-xs font-700 tracking-widest uppercase text-primary block mb-3"
              style={{ fontWeight: 700 }}>
              
              Marine Species Database
            </span>
            <h2
              className="text-3xl lg:text-5xl font-800 text-foreground leading-tight"
              style={{ fontWeight: 800 }}>
              
              Species Under Threat
              <br />
              <span className="text-gradient-cyan">Right Now</span>
            </h2>
          </div>
          <Link
            href="/marine-species-page"
            className="btn-ghost flex items-center gap-2 px-6 py-3 rounded-full text-sm font-600 self-start lg:self-auto"
            style={{ fontWeight: 600 }}>
            
            View All 52+ Species
            <ArrowRight size={16} />
          </Link>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
          {previewSpecies?.map((species) =>
          <Link
            key={species?.id}
            href="/marine-species-page"
            className="glass-card glass-card-hover rounded-3xl overflow-hidden group cursor-pointer block">
            
              {/* Image */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <AppImage
                src={species?.image}
                alt={species?.imageAlt}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw" />
              
                <div className="absolute inset-0 bg-gradient-to-t from-card/80 via-transparent to-transparent" />
                {/* Status Badge */}
                <div className="absolute top-3 left-3">
                  <span
                  className={`text-xs font-700 px-3 py-1.5 rounded-full uppercase tracking-wider ${species?.statusClass}`}
                  style={{ fontWeight: 700 }}>
                  
                    {species?.status}
                  </span>
                </div>
              </div>

              {/* Info */}
              <div className="p-5">
                <h3
                className="text-lg font-700 text-foreground mb-1"
                style={{ fontWeight: 700 }}>
                
                  {species?.name}
                </h3>
                <p className="text-sm text-primary italic mb-4">{species?.scientific}</p>
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <MapPin size={12} className="text-primary flex-shrink-0" />
                    <span className="truncate">{species?.habitat}</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Globe size={12} className="text-secondary flex-shrink-0" />
                    <span>{species?.region}</span>
                  </div>
                </div>
              </div>
            </Link>
          )}
        </div>
      </div>
    </section>);

}