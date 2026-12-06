'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import AppLogo from '@/components/ui/AppLogo';
import { Menu, X, AlertTriangle } from 'lucide-react';

const navLinks = [
  { label: 'Ocean Map', href: '/world-map-page' },
  { label: 'Marine Species', href: '/marine-species-page' },
  { label: 'Live Monitor', href: '/monitoring' },
  { label: 'Report Pollution', href: '/report-pollution' },
  { label: 'Volunteer', href: '/volunteer' },
  { label: 'Admin', href: '/admin' },
  { label: 'Technology', href: '#technology' },
  { label: 'About', href: '#about' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'nav-blur' : 'bg-transparent'
        }`}
      >
        <div className="max-w-screen-2xl mx-auto px-6 lg:px-10">
          <div className="flex items-center h-16 lg:h-20 gap-10">
            {/* Logo — fixed width so nav never overlaps it */}
            <Link href="/" className="flex items-center gap-3 group flex-shrink-0">
              <AppLogo size={36} />
              <span
                className="font-display text-xl tracking-tight text-foreground group-hover:text-primary transition-colors duration-200"
                style={{ fontWeight: 800 }}
              >
                AquaticPulse
              </span>
            </Link>

            {/* Desktop Nav — centred in remaining space */}
            <nav className="hidden lg:flex items-center gap-1 flex-1">
              {navLinks.map((link) => (
                <Link
                  key={`nav-${link.href}`}
                  href={link.href}
                  className={`px-4 py-2 rounded-full text-sm whitespace-nowrap transition-all duration-200 ${
                    isActive(link.href)
                      ? 'text-primary bg-primary/10' :'text-muted-foreground hover:text-foreground hover:bg-white/5'
                  }`}
                  style={{ fontWeight: 600 }}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* CTA — pushed to the right */}
            <div className="hidden lg:flex items-center flex-shrink-0">
              <Link
                href="/report-pollution"
                className="btn-primary flex items-center gap-2 px-5 py-2.5 rounded-full text-sm whitespace-nowrap"
              >
                <AlertTriangle size={14} />
                Report Pollution
              </Link>
            </div>

            {/* Mobile Hamburger */}
            <button
              onClick={() => setMobileOpen(true)}
              className="lg:hidden ml-auto p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-white/5 transition-colors"
              aria-label="Open navigation menu"
            >
              <Menu size={22} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <div className="absolute right-0 top-0 bottom-0 w-72 bg-card border-l border-border flex flex-col">
            <div className="flex items-center justify-between p-5 border-b border-border">
              <span className="font-display text-foreground" style={{ fontWeight: 800 }}>
                AquaticPulse
              </span>
              <button
                onClick={() => setMobileOpen(false)}
                className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-white/5 transition-colors"
                aria-label="Close navigation menu"
              >
                <X size={20} />
              </button>
            </div>
            <nav className="flex-1 p-5 flex flex-col gap-1">
              {navLinks.map((link) => (
                <Link
                  key={`mobile-nav-${link.href}`}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`px-4 py-3 rounded-xl text-sm transition-all duration-200 ${
                    isActive(link.href)
                      ? 'text-primary bg-primary/10' :'text-muted-foreground hover:text-foreground hover:bg-white/5'
                  }`}
                  style={{ fontWeight: 600 }}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
            <div className="p-5 border-t border-border">
              <Link
                href="/report-pollution"
                onClick={() => setMobileOpen(false)}
                className="btn-primary flex items-center justify-center gap-2 w-full py-3 rounded-full text-sm"
              >
                <AlertTriangle size={14} />
                Report Pollution
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}