'use client';
import React, { useState } from 'react';
import dynamic from 'next/dynamic';
import { X, Fish, AlertTriangle, Activity, Leaf, Info, ExternalLink } from 'lucide-react';
import type { WildlifeMarker, PollutionZone } from './LeafletMap';

const HARM_HOTSPOTS_TABLE = [
  { emoji: '🐢', species: 'Sea Turtles',      region: 'Indian Ocean',       threat: 'Plastic ingestion & fishing nets',    impact: '~4,600 deaths/yr',  risk: 'High' },
  { emoji: '🐋', species: 'Humpback Whales',  region: 'South Atlantic',     threat: 'Ship strikes & noise pollution',      impact: '~300 deaths/yr',    risk: 'High' },
  { emoji: '🐬', species: 'Dolphins',         region: 'Pacific Ocean',      threat: 'Bycatch in tuna fisheries',           impact: '~80,000 deaths/yr', risk: 'Critical' },
  { emoji: '🦈', species: 'Whale Sharks',     region: 'Gulf of Mexico',     threat: 'Vessel collisions & finning',         impact: '~1,000 deaths/yr',  risk: 'High' },
  { emoji: '🐠', species: 'Coral Reef Fish',  region: 'Great Barrier Reef', threat: 'Bleaching & acidification',           impact: '30% habitat loss',  risk: 'Critical' },
  { emoji: '🐧', species: 'Penguins',         region: 'Southern Ocean',     threat: 'Krill depletion & oil spills',        impact: '~50,000 deaths/yr', risk: 'High' },
];

const ZONE_COLORS: Record<string, string> = { good: '#22c55e', moderate: '#eab308', high: '#ef4444' };

const LEGEND_ITEMS = [
  { id: 'legend-good',     color: '#22c55e', label: 'Good — No Pollution' },
  { id: 'legend-moderate', color: '#eab308', label: 'Moderate Pollution' },
  { id: 'legend-high',     color: '#ef4444', label: 'High Pollution' },
  { id: 'legend-hotspot',  label: 'Wildlife Marker', emoji: '🐠' },
];

// ── Dynamic import of LeafletMap (SSR disabled) ─────────────────────────────
const LeafletMap = dynamic(() => import('./LeafletMap'), {
  ssr: false,
  loading: () => (
    <div className="flex items-center justify-center bg-[#020b18] w-full" style={{ height: '580px' }}>
      <div className="flex flex-col items-center gap-3">
        <div className="w-8 h-8 border-2 border-cyan-400 border-t-transparent rounded-full animate-spin" />
        <div className="text-cyan-400/60 text-sm">Loading interactive map…</div>
      </div>
    </div>
  ),
});

export default function WorldMapClient() {
  const [selectedWildlife, setSelectedWildlife] = useState<WildlifeMarker | null>(null);
  const [selectedZone, setSelectedZone]         = useState<PollutionZone | null>(null);
  const [popupOpen, setPopupOpen]               = useState(false);

  const handleWildlifeClick = (marker: WildlifeMarker) => { setSelectedWildlife(marker); setSelectedZone(null); setPopupOpen(true); };
  const handleZoneClick     = (zone: PollutionZone)     => { setSelectedZone(zone); setSelectedWildlife(null); setPopupOpen(true); };
  const closePopup          = ()                         => { setPopupOpen(false); setSelectedWildlife(null); setSelectedZone(null); };

  const statusColor = (status: string) => {
    if (status === 'Endangered' || status === 'Critically Endangered') return 'bg-red-500/20 text-red-400 border-red-500/40';
    if (status === 'Vulnerable') return 'bg-orange-500/20 text-orange-400 border-orange-500/40';
    return 'bg-green-500/20 text-green-400 border-green-500/40';
  };
  const threatColor = (level: string) => {
    if (level === 'Critical') return 'text-red-400';
    if (level === 'High') return 'text-orange-400';
    return 'text-yellow-400';
  };

  return (
    <div className="flex flex-col flex-1">
      {/* ── Page Header ─────────────────────────────────────────────────── */}
      <div className="px-6 lg:px-10 py-6 lg:py-8">
        <span className="text-xs tracking-widest uppercase text-primary block mb-2" style={{ fontWeight: 700 }}>
          Live Ocean Monitoring
        </span>
        <h1 className="text-3xl lg:text-5xl text-foreground mb-2" style={{ fontWeight: 800 }}>
          Global Pollution <span className="text-gradient-cyan">Threat Map</span>
        </h1>
        <p className="text-muted-foreground text-sm max-w-2xl">
          Explore marine wildlife habitats worldwide, real-time pollution zones, and live air quality data near major oceans.
        </p>
      </div>

      {/* ── Legend ──────────────────────────────────────────────────────── */}
      <div className="px-6 lg:px-10 pb-4">
        <div className="flex flex-wrap gap-3">
          {LEGEND_ITEMS.map((item) => (
            <div key={item.id} className="flex items-center gap-2.5 px-4 py-2 rounded-full glass-card border border-border text-sm text-foreground">
              {item.emoji ? (
                <span className="text-base">{item.emoji}</span>
              ) : (
                <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: item.color }} />
              )}
              <span className="text-sm" style={{ fontWeight: 500 }}>{item.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ── Map Container ────────────────────────────────────────────────── */}
      <div className="relative px-6 lg:px-10 pb-6">
        {/* Map wrapper — explicit height so Leaflet has a real container */}
        <div className="relative rounded-2xl overflow-hidden border border-border" style={{ height: '580px' }}>
          <LeafletMap
            onWildlifeClick={handleWildlifeClick}
            onZoneClick={handleZoneClick}
          />

          {/* Hint overlay */}
          <div className="absolute top-4 left-4 z-[400] pointer-events-none">
            <div className="glass-card px-3 py-2 rounded-lg border border-primary/20 text-xs text-muted-foreground">
              <span className="text-primary" style={{ fontWeight: 600 }}>Click</span> any marker or zone for details
            </div>
          </div>

          {/* Zone count badges */}
          <div className="absolute bottom-4 right-4 z-[400] flex flex-col gap-2 pointer-events-none">
            <div className="glass-card px-3 py-2 rounded-lg border border-border text-xs text-muted-foreground flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-red-400" />5 High Pollution Zones
            </div>
            <div className="glass-card px-3 py-2 rounded-lg border border-border text-xs text-muted-foreground flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-yellow-400" />3 Moderate Zones
            </div>
            <div className="glass-card px-3 py-2 rounded-lg border border-border text-xs text-muted-foreground flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-400" />3 Clean Zones
            </div>
          </div>
        </div>

        {/* ── Glassmorphism Popup — Wildlife ─────────────────────────────── */}
        {popupOpen && selectedWildlife && (
          <div
            className="fixed inset-0 z-[9999] flex items-center justify-center p-4"
            style={{ background: 'rgba(2,11,24,0.75)', backdropFilter: 'blur(8px)' }}
            onClick={closePopup}
          >
            <div
              className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-3xl border border-white/10"
              style={{
                background: 'rgba(5,15,35,0.95)',
                backdropFilter: 'blur(24px)',
                boxShadow: `0 0 60px ${selectedWildlife.glowColor}33, 0 24px 80px rgba(0,0,0,0.8)`,
                borderColor: `${selectedWildlife.glowColor}33`,
              }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Hero image */}
              <div className="relative h-48 overflow-hidden rounded-t-3xl">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={selectedWildlife.image}
                  alt={selectedWildlife.name}
                  className="w-full h-full object-cover"
                  onError={(e) => { (e.target as HTMLImageElement).src = '/assets/images/no_image.png'; }}
                />
                <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(5,15,35,0.9) 0%, transparent 60%)' }} />
                <button
                  onClick={closePopup}
                  className="absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center text-white/80 hover:text-white transition-colors"
                  style={{ background: 'rgba(5,15,35,0.8)', border: '1px solid rgba(255,255,255,0.15)' }}
                  aria-label="Close popup"
                >
                  <X size={15} />
                </button>
                <div className="absolute bottom-4 left-5">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-3xl">{selectedWildlife.emoji}</span>
                    <div>
                      <h3 className="text-xl text-white" style={{ fontWeight: 800 }}>{selectedWildlife.name}</h3>
                      <p className="text-xs text-white/60 italic">{selectedWildlife.scientificName}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-5 flex flex-col gap-4">
                {/* Status badges */}
                <div className="flex flex-wrap gap-2">
                  <span className={`text-xs px-3 py-1 rounded-full border ${statusColor(selectedWildlife.conservationStatus)}`} style={{ fontWeight: 700 }}>
                    {selectedWildlife.conservationStatus}
                  </span>
                  <span className={`text-xs px-3 py-1 rounded-full border bg-white/5 border-white/10 ${threatColor(selectedWildlife.threatLevel)}`} style={{ fontWeight: 700 }}>
                    {selectedWildlife.threatLevel} Threat
                  </span>
                  <span className="text-xs px-3 py-1 rounded-full border bg-white/5 border-white/10 text-white/60" style={{ fontWeight: 600 }}>
                    {selectedWildlife.populationTrend === 'Decreasing' ? '📉' : selectedWildlife.populationTrend === 'Increasing' ? '📈' : '➡️'} {selectedWildlife.populationTrend}
                  </span>
                </div>

                {/* Stats grid */}
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { label: 'Population', value: selectedWildlife.population, icon: '👥' },
                    { label: 'Habitat', value: selectedWildlife.habitat, icon: '🌊' },
                    { label: 'Diet', value: selectedWildlife.diet, icon: '🍽️' },
                    { label: 'SDG', value: selectedWildlife.sdg, icon: '🎯' },
                  ].map((stat) => (
                    <div key={stat.label} className="rounded-xl p-3" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}>
                      <div className="text-xs text-white/40 mb-1">{stat.icon} {stat.label}</div>
                      <div className="text-xs text-white/80" style={{ fontWeight: 600 }}>{stat.value}</div>
                    </div>
                  ))}
                </div>

                {/* Main threat */}
                <div className="rounded-xl p-4" style={{ background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)' }}>
                  <div className="flex items-center gap-2 mb-2">
                    <AlertTriangle size={13} className="text-red-400 flex-shrink-0" />
                    <span className="text-xs text-red-400 uppercase tracking-wider" style={{ fontWeight: 700 }}>Main Threat</span>
                  </div>
                  <p className="text-sm text-white/80">{selectedWildlife.mainThreat}</p>
                </div>

                {/* Conservation efforts */}
                <div className="rounded-xl p-4" style={{ background: 'rgba(34,197,94,0.08)', border: '1px solid rgba(34,197,94,0.2)' }}>
                  <div className="flex items-center gap-2 mb-2">
                    <Leaf size={13} className="text-green-400 flex-shrink-0" />
                    <span className="text-xs text-green-400 uppercase tracking-wider" style={{ fontWeight: 700 }}>Conservation Efforts</span>
                  </div>
                  <p className="text-sm text-white/80">{selectedWildlife.conservationEfforts}</p>
                </div>

                {/* Interesting fact */}
                <div className="rounded-xl p-4" style={{ background: 'rgba(0,180,216,0.08)', border: '1px solid rgba(0,180,216,0.2)' }}>
                  <div className="flex items-center gap-2 mb-2">
                    <Info size={13} className="text-cyan-400 flex-shrink-0" />
                    <span className="text-xs text-cyan-400 uppercase tracking-wider" style={{ fontWeight: 700 }}>Interesting Fact</span>
                  </div>
                  <p className="text-sm text-white/80">{selectedWildlife.fact}</p>
                </div>

                {/* Action buttons */}
                <div className="flex gap-3 pt-1">
                  <button
                    className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm transition-all"
                    style={{ background: `${selectedWildlife.glowColor}22`, border: `1px solid ${selectedWildlife.glowColor}44`, color: selectedWildlife.glowColor, fontWeight: 700 }}
                    onClick={closePopup}
                  >
                    <ExternalLink size={14} />
                    Learn More
                  </button>
                  <button
                    className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm transition-all"
                    style={{ background: 'rgba(34,197,94,0.15)', border: '1px solid rgba(34,197,94,0.3)', color: '#22c55e', fontWeight: 700 }}
                    onClick={closePopup}
                  >
                    <Leaf size={14} />
                    View Conservation
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ── Glassmorphism Popup — Pollution Zone ───────────────────────── */}
        {popupOpen && selectedZone && (
          <div
            className="fixed inset-0 z-[9999] flex items-center justify-center p-4"
            style={{ background: 'rgba(2,11,24,0.75)', backdropFilter: 'blur(8px)' }}
            onClick={closePopup}
          >
            <div
              className="relative w-full max-w-md rounded-3xl border"
              style={{
                background: 'rgba(5,15,35,0.95)',
                backdropFilter: 'blur(24px)',
                boxShadow: `0 0 60px ${ZONE_COLORS[selectedZone.level]}33, 0 24px 80px rgba(0,0,0,0.8)`,
                borderColor: `${ZONE_COLORS[selectedZone.level]}33`,
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-6">
                {/* Header */}
                <div className="flex items-start justify-between mb-5">
                  <div className="flex items-center gap-3">
                    <div className="w-4 h-4 rounded-full flex-shrink-0" style={{ backgroundColor: ZONE_COLORS[selectedZone.level], boxShadow: `0 0 12px ${ZONE_COLORS[selectedZone.level]}` }} />
                    <div>
                      <h3 className="text-lg text-white" style={{ fontWeight: 800 }}>{selectedZone.name}</h3>
                      <span className="text-xs text-white/50">{selectedZone.type}</span>
                    </div>
                  </div>
                  <button onClick={closePopup} className="p-1.5 rounded-lg text-white/40 hover:text-white transition-colors" aria-label="Close">
                    <X size={16} />
                  </button>
                </div>

                {/* Severity badge */}
                <div className="mb-4">
                  <span
                    className="text-xs px-3 py-1.5 rounded-full uppercase tracking-wider"
                    style={{
                      background: `${ZONE_COLORS[selectedZone.level]}20`,
                      border: `1px solid ${ZONE_COLORS[selectedZone.level]}40`,
                      color: ZONE_COLORS[selectedZone.level],
                      fontWeight: 700,
                    }}
                  >
                    {selectedZone.severity === 'None' ? '✅ Clean Zone' : `⚠️ ${selectedZone.severity}`}
                  </span>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-3 mb-4">
                  <div className="rounded-xl p-3" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}>
                    <div className="text-xs text-white/40 mb-1">Impact</div>
                    <div className="text-xs text-white/80" style={{ fontWeight: 700 }}>{selectedZone.impact}</div>
                  </div>
                  <div className="rounded-xl p-3" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}>
                    <div className="text-xs text-white/40 mb-1">Pollution Type</div>
                    <div className="text-xs text-white/80" style={{ fontWeight: 700 }}>{selectedZone.type}</div>
                  </div>
                </div>

                {/* Affected species */}
                {selectedZone.affectedSpecies.length > 0 && (
                  <div className="mb-4">
                    <div className="text-xs uppercase tracking-wider text-white/40 mb-2" style={{ fontWeight: 700 }}>Affected Species</div>
                    <div className="flex flex-wrap gap-2">
                      {selectedZone.affectedSpecies.map((sp) => (
                        <span key={`sp-${sp}`} className="flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full" style={{ background: 'rgba(0,180,216,0.12)', border: '1px solid rgba(0,180,216,0.25)', color: '#00d4ff' }}>
                          <Fish size={10} />{sp}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Tech solution */}
                <div className="rounded-xl p-4 mb-4" style={{ background: 'rgba(0,180,216,0.08)', border: '1px solid rgba(0,180,216,0.2)' }}>
                  <div className="text-xs text-cyan-400 uppercase tracking-wider mb-2" style={{ fontWeight: 700 }}>💡 Technology Solution</div>
                  <p className="text-sm text-white/80">{selectedZone.techSolution}</p>
                </div>

                {/* Conservation work */}
                <div className="rounded-xl p-4" style={{ background: 'rgba(34,197,94,0.08)', border: '1px solid rgba(34,197,94,0.2)' }}>
                  <div className="flex items-center gap-2 mb-2">
                    <Activity size={13} className="text-green-400" />
                    <span className="text-xs text-green-400 uppercase tracking-wider" style={{ fontWeight: 700 }}>Current Conservation Work</span>
                  </div>
                  <p className="text-sm text-white/80">{selectedZone.conservation}</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ── Marine Animal Harm Hotspots Table ─────────────────────────── */}
      <div className="px-6 lg:px-10 pb-10">
        <div className="mb-6">
          <h2 className="text-2xl lg:text-3xl text-foreground mb-1" style={{ fontWeight: 800 }}>
            Marine Animal Harm Hotspots
          </h2>
          <p className="text-muted-foreground text-sm">
            Regions where marine species face the highest documented threats from human activity.
          </p>
        </div>

        <div className="glass-card rounded-2xl border border-border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  {['Species', 'Region', 'Primary Threat', 'Impact', 'Risk'].map((h) => (
                    <th key={h} className="text-left text-xs tracking-widest uppercase text-muted-foreground px-6 py-4" style={{ fontWeight: 700 }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {HARM_HOTSPOTS_TABLE.map((row, i) => (
                  <tr key={`harm-${i}`} className="border-b border-border/50 hover:bg-white/3 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2.5">
                        <span className="text-lg">{row.emoji}</span>
                        <span className="text-sm text-foreground" style={{ fontWeight: 600 }}>{row.species}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-primary">{row.region}</td>
                    <td className="px-6 py-4 text-sm text-muted-foreground">{row.threat}</td>
                    <td className="px-6 py-4 text-sm text-muted-foreground">{row.impact}</td>
                    <td className="px-6 py-4">
                      <span className={`text-xs px-2.5 py-1 rounded-full ${row.risk === 'Critical' ? 'bg-red-500/20 text-red-400 border border-red-500/40' : 'bg-orange-500/20 text-orange-400 border border-orange-500/40'}`} style={{ fontWeight: 700 }}>
                        {row.risk}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}