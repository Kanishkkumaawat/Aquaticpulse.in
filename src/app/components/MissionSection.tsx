import React from 'react';
import AppImage from '@/components/ui/AppImage';

export default function MissionSection() {
  return (
    <section id="mission" className="py-24 lg:py-32 bg-background">
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-10">
        {/* Section label */}
        <div className="mb-16">
          <span
            className="text-xs font-700 tracking-widest uppercase text-primary"
            style={{ fontWeight: 700 }}>
            
            Our Mission
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Text */}
          <div>
            <h2
              className="text-4xl lg:text-5xl xl:text-6xl font-800 text-foreground leading-tight mb-6"
              style={{ fontWeight: 800 }}>
              
              Every species lost is a chapter of Earth&apos;s story{' '}
              <span className="text-gradient-cyan">erased forever.</span>
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              Over 2.2 million marine species share our oceans, yet scientists estimate we have catalogued fewer than 20% of them. As pollution, climate change, and human activity accelerate, hundreds of species face extinction before we even know they exist.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed mb-10">
              AquaticPulse bridges the gap between cutting-edge AI and citizen science — giving every person on Earth the power to monitor, report, and protect the blue heart of our planet.
            </p>
            <div className="grid grid-cols-2 gap-6">
              {[
              { value: '71%', label: 'of Earth covered by ocean' },
              { value: '80%', label: 'of species undiscovered' },
              { value: '1M+', label: 'species threatened globally' },
              { value: '8M', label: 'tonnes of plastic yearly' }]?.
              map((stat) =>
              <div key={`mission-stat-${stat?.label}`} className="glass-card rounded-2xl p-5">
                  <div
                  className="text-3xl font-800 text-primary mb-1"
                  style={{ fontWeight: 800 }}>
                  
                    {stat?.value}
                  </div>
                  <div className="text-sm text-muted-foreground">{stat?.label}</div>
                </div>
              )}
            </div>
          </div>

          {/* Right: Image */}
          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden aspect-[4/5]">
              <AppImage
                src="https://images.unsplash.com/photo-1698699653773-6dae6267c3b1"
                alt="Majestic sea turtle swimming through clear blue tropical ocean water with sunlight rays filtering from surface"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw" />
              
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-6 -left-6 glass-card rounded-2xl p-5 glow-cyan">
              <div className="text-xs font-600 text-muted-foreground uppercase tracking-wider mb-1" style={{ fontWeight: 600 }}>
                SDG 14 Aligned
              </div>
              <div className="text-lg font-700 text-foreground" style={{ fontWeight: 700 }}>
                Life Below Water
              </div>
              <div className="text-sm text-primary">United Nations Goal</div>
            </div>
          </div>
        </div>
      </div>
    </section>);

}