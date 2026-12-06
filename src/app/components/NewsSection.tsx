import React from 'react';
import AppImage from '@/components/ui/AppImage';
import { Calendar, ArrowRight, Tag } from 'lucide-react';

const newsItems = [
{
  id: 'news-001',
  title: 'AI Identifies New Deep-Sea Coral Species in Mariana Trench',
  excerpt: 'AquaticPulse AI models analyzing ROV footage from 6,200m depth have detected morphological patterns consistent with an undescribed coral genus, pending peer review.',
  category: 'Discovery',
  categoryColor: 'text-primary bg-primary/10',
  date: 'Jul 22, 2026',
  readTime: '4 min read',
  image: "https://images.unsplash.com/photo-1530811931524-b2ba95e6d78c",
  imageAlt: 'Glowing deep sea coral formations photographed by ROV in pitch black deep ocean environment'
},
{
  id: 'news-002',
  title: 'Pacific Plastic Patch Expands 12% — New Satellite Data Confirms',
  excerpt: 'Latest multi-spectral satellite analysis shows the Great Pacific Garbage Patch has grown to an estimated 1.8 million km², driven by increased microplastic density.',
  category: 'Alert',
  categoryColor: 'text-red-400 bg-red-400/10',
  date: 'Jul 19, 2026',
  readTime: '6 min read',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_15d37b24b-1775216693173.png",
  imageAlt: 'Aerial view of plastic debris and waste floating in Pacific ocean showing extent of plastic pollution'
},
{
  id: 'news-003',
  title: 'Vaquita Population Rises to 12 — First Positive Count in 5 Years',
  excerpt: 'Acoustic monitoring buoys in the Gulf of California detected 12 distinct Vaquita porpoise vocalizations in June 2026, offering cautious hope for the world\'s most endangered marine mammal.',
  category: 'Conservation',
  categoryColor: 'text-teal-400 bg-teal-400/10',
  date: 'Jul 15, 2026',
  readTime: '5 min read',
  image: "https://images.unsplash.com/photo-1628920649660-01c2d63d611b",
  imageAlt: 'Small porpoise surfacing in calm blue ocean water near coastal area in early morning light'
}];


export default function NewsSection() {
  return (
    <section id="news" className="py-24 lg:py-32 section-gradient">
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div>
            <span
              className="text-xs font-700 tracking-widest uppercase text-primary block mb-3"
              style={{ fontWeight: 700 }}>
              
              Latest Updates
            </span>
            <h2
              className="text-3xl lg:text-5xl font-800 text-foreground leading-tight"
              style={{ fontWeight: 800 }}>
              
              Conservation News{' '}
              <span className="text-gradient-cyan">This Week</span>
            </h2>
          </div>
          <button className="btn-ghost flex items-center gap-2 px-6 py-3 rounded-full text-sm font-600 self-start lg:self-auto" style={{ fontWeight: 600 }}>
            All News
            <ArrowRight size={16} />
          </button>
        </div>

        {/* News Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {newsItems?.map((item) =>
          <article
            key={item?.id}
            className="glass-card glass-card-hover rounded-3xl overflow-hidden flex flex-col cursor-pointer">
            
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <AppImage
                src={item?.image}
                alt={item?.imageAlt}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 33vw" />
              
                <div className="absolute inset-0 bg-gradient-to-t from-card/60 to-transparent" />
              </div>
              {/* Content */}
              <div className="p-6 flex flex-col gap-3 flex-1">
                <div className="flex items-center gap-3">
                  <span
                  className={`flex items-center gap-1.5 text-xs font-600 px-2.5 py-1 rounded-full ${item?.categoryColor}`}
                  style={{ fontWeight: 600 }}>
                  
                    <Tag size={10} />
                    {item?.category}
                  </span>
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Calendar size={10} />
                    {item?.date}
                  </div>
                </div>
                <h3
                className="text-base font-700 text-foreground leading-snug line-clamp-2"
                style={{ fontWeight: 700 }}>
                
                  {item?.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3 flex-1">
                  {item?.excerpt}
                </p>
                <div className="flex items-center justify-between pt-2 border-t border-border">
                  <span className="text-xs text-muted-foreground">{item?.readTime}</span>
                  <ArrowRight size={14} className="text-primary" />
                </div>
              </div>
            </article>
          )}
        </div>
      </div>
    </section>);

}