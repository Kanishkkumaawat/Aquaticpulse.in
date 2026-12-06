import React from 'react';
import Link from 'next/link';
import { Search, AlertTriangle, ChevronDown } from 'lucide-react';
import AppImage from '@/components/ui/AppImage';

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <AppImage
          src="https://img.rocket.new/generatedImages/rocket_gen_img_1024cce90-1772293388049.png"
          alt="Vibrant underwater coral reef scene with colorful fish and bioluminescent sea creatures in deep blue ocean"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw" />
        
        <div className="hero-overlay absolute inset-0" />
        {/* Cyan tint overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-accent/10 via-transparent to-primary/5" />
      </div>
      {/* Floating Particles (static for SSR safety) */}
      <div className="absolute inset-0 z-1 pointer-events-none overflow-hidden">
        {[
        { w: 4, h: 4, left: '15%', top: '20%', delay: '0s', dur: '8s' },
        { w: 6, h: 6, left: '80%', top: '30%', delay: '2s', dur: '10s' },
        { w: 3, h: 3, left: '45%', top: '60%', delay: '4s', dur: '7s' },
        { w: 5, h: 5, left: '70%', top: '70%', delay: '1s', dur: '9s' },
        { w: 4, h: 4, left: '25%', top: '80%', delay: '3s', dur: '11s' },
        { w: 3, h: 3, left: '60%', top: '15%', delay: '5s', dur: '8s' }]?.
        map((p, i) =>
        <div
          key={`particle-${i}`}
          className="absolute rounded-full bg-primary/30"
          style={{
            width: `${p?.w}px`,
            height: `${p?.h}px`,
            left: p?.left,
            top: p?.top,
            animation: `float ${p?.dur} ease-in-out infinite`,
            animationDelay: p?.delay
          }} />

        )}
      </div>
      {/* Content */}
      <div className="relative z-10 max-w-screen-2xl mx-auto px-6 lg:px-10 text-center pt-20">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border border-primary/20 text-primary text-xs font-600 mb-8 animate-fade-in-up" style={{ fontWeight: 600 }}>
          <div className="w-2 h-2 rounded-full bg-primary pulse-glow" />
          AI-Powered Marine Conservation Platform
        </div>

        {/* Headline */}
        <h1
          className="text-5xl md:text-7xl lg:text-8xl xl:text-9xl font-800 text-foreground leading-none tracking-tight mb-6"
          style={{ fontWeight: 800 }}>
          
          Protecting Life
          <br />
          <em className="text-gradient-cyan not-italic font-800" style={{ fontWeight: 800 }}>
            Below Water
          </em>
          <br />
          Through Technology
        </h1>

        {/* Subtitle */}
        <p className="text-lg md:text-xl lg:text-2xl text-muted-foreground max-w-3xl mx-auto mb-10 leading-relaxed">
          AI-powered biodiversity conservation platform for protecting marine ecosystems using real-time monitoring, satellite imagery, and citizen science.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <Link
            href="/marine-species-page"
            className="btn-primary flex items-center gap-2.5 px-8 py-4 rounded-full text-base font-700"
            style={{ fontWeight: 700 }}>
            
            <Search size={18} />
            Explore Marine Life
          </Link>
          <Link
            href="#report"
            className="btn-ghost flex items-center gap-2.5 px-8 py-4 rounded-full text-base font-600"
            style={{ fontWeight: 600 }}>
            
            <AlertTriangle size={18} />
            Report Pollution
          </Link>
          <Link
            href="#mission"
            className="flex items-center gap-2 px-6 py-4 rounded-full text-muted-foreground hover:text-foreground transition-colors text-base font-600"
            style={{ fontWeight: 600 }}>
            
            Learn More
            <ChevronDown size={16} />
          </Link>
        </div>

        {/* Scroll Indicator */}
        <div className="flex flex-col items-center gap-2 text-muted-foreground">
          <span className="text-xs tracking-widest uppercase font-600" style={{ fontWeight: 600 }}>Scroll</span>
          <div className="w-px h-12 bg-gradient-to-b from-primary/60 to-transparent" />
        </div>
      </div>
    </section>);

}