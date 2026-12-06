'use client';
import React, { useEffect, useRef, useState } from 'react';

const techCards = [
{
  id: 'tech-ai',
  category: 'CORE TECHNOLOGY',
  title: 'Artificial Intelligence',
  subtitle: 'COMPUTER VISION & ML',
  description:
  'Deep learning models identify 4,200+ species from underwater imagery in under 200ms. Trained on 12M+ labeled ocean photographs with 97.3% accuracy.',
  stat: '97.3%',
  statLabel: 'ID ACCURACY',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1024cce90-1772293388049.png",
  imageAlt: 'Deep ocean underwater view with bioluminescent marine life',
  size: 'large',
  accentColor: '#00F5FF'
},
{
  id: 'tech-iot',
  category: 'INFRASTRUCTURE',
  title: 'IoT Sensor Networks',
  subtitle: 'REAL-TIME OCEAN DATA',
  description:
  '2,400 underwater sensors monitoring temperature, pH, salinity, and oxygen levels across 47 ocean zones.',
  stat: '2,400',
  statLabel: 'ACTIVE SENSORS',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1e13c3fe8-1766331985817.png",
  imageAlt: 'Underwater ocean sensor buoy monitoring station',
  size: 'small',
  accentColor: '#00B4D8'
},
{
  id: 'tech-gis',
  category: 'MAPPING',
  title: 'GIS Mapping',
  subtitle: 'GEOSPATIAL INTELLIGENCE',
  description:
  'Interactive maps overlay species migration, pollution plumes, and habitat changes using multi-spectral satellite data.',
  stat: '340M km²',
  statLabel: 'OCEAN MAPPED',
  image: "https://images.unsplash.com/photo-1614728672820-e88260ce6d0d",
  imageAlt: 'Satellite view of Earth showing ocean regions and coastlines',
  size: 'small',
  accentColor: '#0077B6'
},
{
  id: 'tech-satellite',
  category: 'SPACE TECH',
  title: 'Satellite Monitoring',
  subtitle: 'GLOBAL COVERAGE',
  description:
  'Partnerships with ESA and NASA provide daily satellite passes covering 71% of global ocean surface.',
  stat: '71%',
  statLabel: 'GLOBAL COVERAGE',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1140b78d7-1785064083825.png",
  imageAlt: 'Satellite orbiting Earth over ocean monitoring environmental data',
  size: 'medium',
  accentColor: '#00F5FF'
},
{
  id: 'tech-cloud',
  category: 'INFRASTRUCTURE',
  title: 'Cloud Computing',
  subtitle: 'SCALABLE INFRASTRUCTURE',
  description:
  'Petabyte-scale ocean data processed on distributed cloud infrastructure with 99.97% uptime.',
  stat: '4.2 PB',
  statLabel: 'DATA PROCESSED',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1684f325c-1772376035798.png",
  imageAlt: 'Data center server racks with blue lighting for cloud computing',
  size: 'medium',
  accentColor: '#00B4D8'
},
{
  id: 'tech-citizen',
  category: 'COMMUNITY',
  title: 'Citizen Science',
  subtitle: 'COMMUNITY INTELLIGENCE',
  description:
  '18,700+ volunteers worldwide contributing species sightings, pollution reports, and water quality observations.',
  stat: '18.7K',
  statLabel: 'CONTRIBUTORS',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_185b3acfc-1784397910022.png",
  imageAlt: 'Marine conservation volunteers on research vessel collecting ocean data',
  size: 'medium',
  accentColor: '#0077B6'
}];


function AnimatedStat({ value, label }: {value: string;label: string;}) {
  const [displayed, setDisplayed] = useState('0');
  const ref = useRef<HTMLDivElement>(null);
  const animated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !animated.current) {
          animated.current = true;
          const numericMatch = value.match(/[\d.]+/);
          if (!numericMatch) {setDisplayed(value);return;}
          const target = parseFloat(numericMatch[0]);
          const suffix = value.replace(numericMatch[0], '');
          const duration = 1400;
          const steps = 40;
          const increment = target / steps;
          let current = 0;
          let step = 0;
          const timer = setInterval(() => {
            step++;
            current = Math.min(current + increment, target);
            const formatted = Number.isInteger(target) ?
            Math.round(current).toLocaleString() :
            current.toFixed(1);
            setDisplayed(formatted + suffix);
            if (step >= steps) clearInterval(timer);
          }, duration / steps);
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value]);

  return (
    <div ref={ref}>
      <div className="text-3xl lg:text-4xl font-800 text-white tabular-nums" style={{ fontWeight: 800 }}>
        {displayed || value}
      </div>
      <div className="text-xs font-700 tracking-widest text-white/60 mt-0.5" style={{ fontWeight: 700 }}>
        {label}
      </div>
    </div>);

}

export default function TechnologySection() {
  return (
    <section id="technology" className="py-24 lg:py-32 section-gradient">
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-14">
          <div>
            <span className="text-xs font-700 tracking-widest uppercase text-primary block mb-3" style={{ fontWeight: 700 }}>
              Technology Stack
            </span>
            <h2 className="text-5xl lg:text-7xl font-800 text-foreground italic" style={{ fontWeight: 800, fontStyle: 'italic' }}>
              Technology
            </h2>
          </div>
          <p className="text-muted-foreground text-base max-w-sm lg:text-right leading-relaxed">
            Six integrated technology pillars working in concert to monitor, protect, and restore marine biodiversity at global scale.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* Large card — AI — spans 2 rows */}
          <div className="lg:col-span-2 lg:row-span-2 relative rounded-3xl overflow-hidden group cursor-pointer min-h-[420px] lg:min-h-[560px]">
            <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
              style={{ backgroundImage: `url(${techCards[0].image})` }} />
            
            <div className="absolute inset-0 bg-gradient-to-br from-[#020B18]/60 via-[#020B18]/30 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#020B18]/90 via-[#020B18]/20 to-transparent" />
            <div className="relative h-full flex flex-col justify-between p-8 lg:p-10">
              <div>
                <span className="inline-block text-xs font-700 tracking-widest uppercase px-3 py-1.5 rounded-full border border-white/20 bg-white/10 backdrop-blur-sm text-white/80 mb-5" style={{ fontWeight: 700 }}>
                  {techCards[0].category}
                </span>
                <h3 className="text-3xl lg:text-5xl font-800 text-white mb-2" style={{ fontWeight: 800 }}>
                  {techCards[0].title}
                </h3>
                <p className="text-xs font-700 tracking-widest text-primary mb-4" style={{ fontWeight: 700 }}>
                  {techCards[0].subtitle}
                </p>
                <p className="text-white/70 text-sm lg:text-base leading-relaxed max-w-lg">
                  {techCards[0].description}
                </p>
              </div>
              <AnimatedStat value={techCards[0].stat} label={techCards[0].statLabel} />
            </div>
          </div>

          {/* IoT Sensor */}
          <div className="relative rounded-3xl overflow-hidden group cursor-pointer min-h-[220px]">
            <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
              style={{ backgroundImage: `url(${techCards[1].image})` }} />
            
            <div className="absolute inset-0 bg-gradient-to-t from-[#020B18]/90 via-[#020B18]/40 to-[#020B18]/20" />
            <div className="relative h-full flex flex-col justify-between p-6">
              <div>
                <span className="inline-block text-xs font-700 tracking-widest uppercase px-3 py-1 rounded-full border border-white/20 bg-white/10 backdrop-blur-sm text-white/80 mb-3" style={{ fontWeight: 700 }}>
                  {techCards[1].category}
                </span>
                <h3 className="text-xl lg:text-2xl font-800 text-white mb-1" style={{ fontWeight: 800 }}>
                  {techCards[1].title}
                </h3>
                <p className="text-xs font-700 tracking-widest text-primary mb-2" style={{ fontWeight: 700 }}>
                  {techCards[1].subtitle}
                </p>
                <p className="text-white/60 text-xs leading-relaxed line-clamp-2">
                  {techCards[1].description}
                </p>
              </div>
              <AnimatedStat value={techCards[1].stat} label={techCards[1].statLabel} />
            </div>
          </div>

          {/* GIS Mapping */}
          <div className="relative rounded-3xl overflow-hidden group cursor-pointer min-h-[220px]">
            <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
              style={{ backgroundImage: `url(${techCards[2].image})` }} />
            
            <div className="absolute inset-0 bg-gradient-to-t from-[#020B18]/90 via-[#020B18]/40 to-[#020B18]/20" />
            <div className="relative h-full flex flex-col justify-between p-6">
              <div>
                <span className="inline-block text-xs font-700 tracking-widest uppercase px-3 py-1 rounded-full border border-white/20 bg-white/10 backdrop-blur-sm text-white/80 mb-3" style={{ fontWeight: 700 }}>
                  {techCards[2].category}
                </span>
                <h3 className="text-xl lg:text-2xl font-800 text-white mb-1" style={{ fontWeight: 800 }}>
                  {techCards[2].title}
                </h3>
                <p className="text-xs font-700 tracking-widest text-primary mb-2" style={{ fontWeight: 700 }}>
                  {techCards[2].subtitle}
                </p>
                <p className="text-white/60 text-xs leading-relaxed line-clamp-2">
                  {techCards[2].description}
                </p>
              </div>
              <AnimatedStat value={techCards[2].stat} label={techCards[2].statLabel} />
            </div>
          </div>

          {/* Bottom row — 3 equal cards */}
          {techCards.slice(3).map((card) =>
          <div key={card.id} className="relative rounded-3xl overflow-hidden group cursor-pointer min-h-[220px]">
              <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
              style={{ backgroundImage: `url(${card.image})` }} />
            
              <div className="absolute inset-0 bg-gradient-to-t from-[#020B18]/90 via-[#020B18]/40 to-[#020B18]/20" />
              <div className="relative h-full flex flex-col justify-between p-6">
                <div>
                  <span className="inline-block text-xs font-700 tracking-widest uppercase px-3 py-1 rounded-full border border-white/20 bg-white/10 backdrop-blur-sm text-white/80 mb-3" style={{ fontWeight: 700 }}>
                    {card.category}
                  </span>
                  <h3 className="text-xl lg:text-2xl font-800 text-white mb-1" style={{ fontWeight: 800 }}>
                    {card.title}
                  </h3>
                  <p className="text-xs font-700 tracking-widest text-primary mb-2" style={{ fontWeight: 700 }}>
                    {card.subtitle}
                  </p>
                  <p className="text-white/60 text-xs leading-relaxed line-clamp-2">
                    {card.description}
                  </p>
                </div>
                <AnimatedStat value={card.stat} label={card.statLabel} />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>);

}