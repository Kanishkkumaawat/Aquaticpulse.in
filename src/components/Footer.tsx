import React from 'react';
import Link from 'next/link';
import AppLogo from '@/components/ui/AppLogo';
import { Mail, MapPin, Globe } from 'lucide-react';

// Inline SVG brand icons (lucide-react removed brand icons in v1)
const TwitterIcon = ({ size = 15 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const InstagramIcon = ({ size = 15 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const YoutubeIcon = ({ size = 15 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
  </svg>
);

const GithubIcon = ({ size = 15 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
  </svg>
);

const footerLinks = {
  Platform: [
    { label: 'Ocean Map', href: '/world-map-page' },
    { label: 'Marine Species', href: '/marine-species-page' },
    { label: 'Report Pollution', href: '#report' },
    { label: 'Dashboard', href: '#dashboard' },
  ],
  Conservation: [
    { label: 'Pollution Types', href: '#pollution' },
    { label: 'Endangered Species', href: '/marine-species-page' },
    { label: 'Ocean Acidification', href: '#' },
    { label: 'Climate Impact', href: '#' },
  ],
  Technology: [
    { label: 'AI & Computer Vision', href: '#technology' },
    { label: 'Satellite Monitoring', href: '#technology' },
    { label: 'IoT Sensors', href: '#technology' },
    { label: 'Open Data', href: '#' },
  ],
  Community: [
    { label: 'Volunteer', href: '#volunteer' },
    { label: 'Research Partners', href: '#' },
    { label: 'News & Updates', href: '#news' },
    { label: 'Contact Us', href: '#' },
  ],
};

const socialLinks = [
  { icon: TwitterIcon, href: '#', label: 'Twitter' },
  { icon: InstagramIcon, href: '#', label: 'Instagram' },
  { icon: YoutubeIcon, href: '#', label: 'YouTube' },
  { icon: GithubIcon, href: '#', label: 'GitHub' },
];

export default function Footer() {
  return (
    <footer className="bg-muted border-t border-border">
      {/* Main Footer */}
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-10 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <AppLogo size={36} />
              <span className="font-display text-xl text-foreground" style={{ fontWeight: 800 }}>
                AquaticPulse
              </span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed mb-6 max-w-xs">
              AI-powered marine biodiversity conservation platform protecting ocean ecosystems through real-time monitoring, satellite imagery, and citizen science.
            </p>
            <div className="flex items-center gap-3">
              {socialLinks?.map((social) => (
                <a
                  key={`footer-social-${social?.label}`}
                  href={social?.href}
                  aria-label={social?.label}
                  className="w-9 h-9 rounded-full bg-border/50 flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 hover:border-primary/30 border border-border transition-all duration-200"
                >
                  <social.icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks)?.map(([category, links]) => (
            <div key={`footer-cat-${category}`}>
              <h4
                className="text-xs font-700 tracking-widest text-muted-foreground uppercase mb-4"
                style={{ fontWeight: 700 }}
              >
                {category}
              </h4>
              <ul className="flex flex-col gap-2.5">
                {links?.map((link) => (
                  <li key={`footer-link-${link?.label}`}>
                    <Link
                      href={link?.href}
                      className="text-sm text-muted-foreground hover:text-primary transition-colors duration-200"
                    >
                      {link?.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Contact Bar */}
        <div className="mt-12 pt-8 border-t border-border flex flex-col md:flex-row items-start md:items-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <Mail size={14} className="text-primary" />
            <span>contact@aquaticpulse.org</span>
          </div>
          <div className="flex items-center gap-2">
            <Globe size={14} className="text-primary" />
            <span>www.aquaticpulse.org</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin size={14} className="text-primary" />
            <span>Global Ocean Research Network</span>
          </div>
        </div>
      </div>
      {/* Bottom Bar */}
      <div className="border-t border-border">
        <div className="max-w-screen-2xl mx-auto px-6 lg:px-10 py-5 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
          <span>© 2026 AquaticPulse. All rights reserved. Dedicated to SDG 14 — Life Below Water.</span>
          <div className="flex items-center gap-4">
            <Link href="#" className="hover:text-primary transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-primary transition-colors">Terms of Service</Link>
            <Link href="#" className="hover:text-primary transition-colors">Open Data License</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}