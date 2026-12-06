'use client';
import React, { useEffect, useRef } from 'react';

// ── Wildlife marker data with real geographic coordinates ──────────────────
export const WILDLIFE_MARKERS = [
{
  id: 'wl-001', lat: 30.0, lng: -145.0, emoji: '🐋', name: 'Blue Whale',
  scientificName: 'Balaenoptera musculus', habitat: 'North Pacific Ocean',
  conservationStatus: 'Endangered', population: '~10,000–25,000', diet: 'Krill, small fish',
  threatLevel: 'High', mainThreat: 'Ship strikes and entanglement in fishing gear',
  conservationEfforts: 'International Whaling Commission protections, vessel speed restrictions in feeding zones',
  sdg: 'SDG 14 — Life Below Water',
  fact: 'The blue whale is the largest animal ever known to have existed, reaching up to 33 meters in length.',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1f66a0a43-1785066725721.png",
  populationTrend: 'Increasing', glowColor: '#00B4D8'
},
{
  id: 'wl-002', lat: -15.0, lng: 75.0, emoji: '🐢', name: 'Green Sea Turtle',
  scientificName: 'Chelonia mydas', habitat: 'Indian Ocean',
  conservationStatus: 'Endangered', population: '~85,000–90,000', diet: 'Seagrass, algae, jellyfish',
  threatLevel: 'Critical', mainThreat: 'Plastic ingestion, ghost net entanglement, and beach development',
  conservationEfforts: 'Nest protection programs, fishing gear modifications, marine protected areas',
  sdg: 'SDG 14 — Life Below Water',
  fact: 'Sea turtles have existed for over 100 million years and navigate using the Earth\'s magnetic field.',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_14f42941f-1785066724785.png",
  populationTrend: 'Decreasing', glowColor: '#22c55e'
},
{
  id: 'wl-003', lat: -30.0, lng: -40.0, emoji: '🐬', name: 'Bottlenose Dolphin',
  scientificName: 'Tursiops truncatus', habitat: 'South Atlantic Ocean',
  conservationStatus: 'Least Concern', population: '~600,000', diet: 'Fish, squid, crustaceans',
  threatLevel: 'Moderate', mainThreat: 'Bycatch in tuna fisheries and ocean noise pollution',
  conservationEfforts: 'Dolphin-safe fishing certifications, acoustic monitoring programs',
  sdg: 'SDG 14 — Life Below Water',
  fact: 'Dolphins sleep with one eye open, resting one brain hemisphere at a time.',
  image: "https://images.unsplash.com/photo-1627477002754-7b3288e5c56c",
  populationTrend: 'Stable', glowColor: '#60a5fa'
},
{
  id: 'wl-004', lat: -25.0, lng: 130.0, emoji: '🦈', name: 'Great White Shark',
  scientificName: 'Carcharodon carcharias', habitat: 'Waters off Australia',
  conservationStatus: 'Vulnerable', population: '~3,500', diet: 'Fish, seals, sea lions',
  threatLevel: 'Critical', mainThreat: 'Illegal finning, bycatch, and trophy hunting',
  conservationEfforts: 'CITES Appendix II listing, shark finning bans, marine sanctuaries',
  sdg: 'SDG 14 — Life Below Water',
  fact: 'Great white sharks can detect a single drop of blood in 100 liters of water.',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1fe1f6638-1785066724441.png",
  populationTrend: 'Decreasing', glowColor: '#ef4444'
},
{
  id: 'wl-005', lat: -15.0, lng: 148.0, emoji: '🐠', name: 'Clownfish',
  scientificName: 'Amphiprion ocellaris', habitat: 'Great Barrier Reef',
  conservationStatus: 'Least Concern', population: 'Millions', diet: 'Algae, plankton, small invertebrates',
  threatLevel: 'High', mainThreat: 'Coral bleaching from ocean warming and acidification',
  conservationEfforts: 'Coral restoration programs, reef monitoring networks, climate action',
  sdg: 'SDG 13 — Climate Action',
  fact: 'The Great Barrier Reef is the world\'s largest living structure, visible from space.',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_167b98d13-1785066725440.png",
  populationTrend: 'Decreasing', glowColor: '#f97316'
},
{
  id: 'wl-006', lat: 35.0, lng: -155.0, emoji: '🐙', name: 'Giant Pacific Octopus',
  scientificName: 'Enteroctopus dofleini', habitat: 'North Pacific Ocean',
  conservationStatus: 'Least Concern', population: 'Unknown', diet: 'Crabs, clams, fish',
  threatLevel: 'Moderate', mainThreat: 'Overharvesting and deep-sea trawling habitat destruction',
  conservationEfforts: 'Catch limits, deep-sea protected areas, sustainable fishery certifications',
  sdg: 'SDG 14 — Life Below Water',
  fact: 'Octopuses have three hearts, blue blood, and can change color in milliseconds.',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_109c2c0f7-1785066724479.png",
  populationTrend: 'Stable', glowColor: '#a855f7'
},
{
  id: 'wl-007', lat: 72.0, lng: -40.0, emoji: '🦭', name: 'Harp Seal',
  scientificName: 'Pagophilus groenlandicus', habitat: 'Greenland Sea',
  conservationStatus: 'Least Concern', population: '~7.6 million', diet: 'Fish, crustaceans',
  threatLevel: 'Moderate', mainThreat: 'Sea ice loss from climate change reducing pupping habitat',
  conservationEfforts: 'Commercial hunting bans in EU, Arctic climate agreements',
  sdg: 'SDG 13 — Climate Action',
  fact: 'Harp seal pups are born with white fur that camouflages them on Arctic ice.',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1c75d1413-1785066725204.png",
  populationTrend: 'Stable', glowColor: '#94a3b8'
},
{
  id: 'wl-008', lat: -65.0, lng: -64.0, emoji: '🐧', name: 'Emperor Penguin',
  scientificName: 'Aptenodytes forsteri', habitat: 'Antarctica',
  conservationStatus: 'Vulnerable', population: '~595,000', diet: 'Fish, squid, krill',
  threatLevel: 'High', mainThreat: 'Krill depletion and sea ice loss from climate change',
  conservationEfforts: 'Antarctic Treaty protections, krill fishing quotas, climate agreements',
  sdg: 'SDG 13 — Climate Action',
  fact: 'Emperor penguins can dive to 550 meters and hold their breath for 22 minutes.',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1110920e6-1785066725684.png",
  populationTrend: 'Decreasing', glowColor: '#38bdf8'
},
{
  id: 'wl-009', lat: 15.0, lng: -67.0, emoji: '🦀', name: 'Caribbean Spiny Lobster',
  scientificName: 'Panulirus argus', habitat: 'Caribbean Sea',
  conservationStatus: 'Least Concern', population: 'Millions', diet: 'Mollusks, worms, algae',
  threatLevel: 'Moderate', mainThreat: 'Overfishing and coral reef degradation from plastic pollution',
  conservationEfforts: 'Seasonal fishing bans, marine protected areas, reef restoration',
  sdg: 'SDG 14 — Life Below Water',
  fact: 'Caribbean spiny lobsters migrate in single-file lines of up to 50 individuals.',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1554b2e08-1785066725161.png",
  populationTrend: 'Decreasing', glowColor: '#fb923c'
},
{
  id: 'wl-010', lat: 5.0, lng: 125.0, emoji: '🦑', name: 'Humboldt Squid',
  scientificName: 'Dosidicus gigas', habitat: 'Coral Triangle',
  conservationStatus: 'Least Concern', population: 'Unknown', diet: 'Fish, crustaceans, other squid',
  threatLevel: 'Moderate', mainThreat: 'Deep-sea trawling and ocean deoxygenation',
  conservationEfforts: 'Deep-sea fishing regulations, oxygen minimum zone monitoring',
  sdg: 'SDG 14 — Life Below Water',
  fact: 'Humboldt squid can change color rapidly and communicate using bioluminescence.',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_16f59fe63-1785066725844.png",
  populationTrend: 'Stable', glowColor: '#e879f9'
}];


// ── Pollution zones ────────────────────────────────────────────────────────
export const POLLUTION_ZONES_DATA = [
{ id: 'pz-001', lat: 37.5, lng: -122.0, level: 'high' as const, name: 'San Francisco Bay', type: 'Industrial Runoff', severity: 'Severe', affectedSpecies: ['Pacific Salmon', 'Harbor Seal', 'Brown Pelican'], impact: '340 km² affected', techSolution: 'Advanced filtration & stormwater management', conservation: 'Bay Area Clean Water Program active since 2019' },
{ id: 'pz-002', lat: 29.5, lng: -89.5, level: 'high' as const, name: 'Mississippi Delta Dead Zone', type: 'Agricultural Runoff', severity: 'Critical', affectedSpecies: ['Gulf Sturgeon', 'Blue Crab', 'Shrimp'], impact: '22,700 km² hypoxic zone', techSolution: 'Precision agriculture & wetland buffers', conservation: 'Gulf Hypoxia Task Force monitoring program' },
{ id: 'pz-003', lat: 22.3, lng: 114.2, level: 'high' as const, name: 'Pearl River Delta', type: 'Industrial Discharge', severity: 'Severe', affectedSpecies: ['Chinese White Dolphin', 'Horseshoe Crab'], impact: '2,400 km² contaminated', techSolution: 'Industrial wastewater treatment upgrades', conservation: 'Pearl River Delta Marine Conservation Initiative' },
{ id: 'pz-004', lat: 35.5, lng: 139.5, level: 'high' as const, name: 'Tokyo Bay', type: 'Urban Runoff', severity: 'High', affectedSpecies: ['Japanese Eel', 'Flatfish'], impact: '920 km² affected', techSolution: 'Smart sewage treatment & green infrastructure', conservation: 'Tokyo Bay Regeneration Project' },
{ id: 'pz-005', lat: 1.3, lng: 103.8, level: 'high' as const, name: 'Singapore Strait', type: 'Shipping Pollution', severity: 'High', affectedSpecies: ['Dugong', 'Hawksbill Turtle'], impact: '280 km² oil sheen', techSolution: 'Green shipping corridors & ballast water treatment', conservation: 'IMO MARPOL enforcement zone' },
{ id: 'pz-006', lat: 12.8, lng: 45.0, level: 'moderate' as const, name: 'Gulf of Aden', type: 'Shipping Traffic', severity: 'Moderate', affectedSpecies: ['Whale Shark', 'Green Turtle'], impact: '890 km² affected', techSolution: 'Vessel routing optimization', conservation: 'Regional Marine Pollution Emergency Response Centre' },
{ id: 'pz-007', lat: 51.5, lng: 3.0, level: 'moderate' as const, name: 'North Sea Southern Bight', type: 'Nutrient Pollution', severity: 'Moderate', affectedSpecies: ['Common Seal', 'Atlantic Herring'], impact: '1,200 km² algal blooms', techSolution: 'Nitrogen reduction in agriculture', conservation: 'OSPAR Commission North Sea Action Plan' },
{ id: 'pz-008', lat: -8.0, lng: -35.0, level: 'moderate' as const, name: 'Northeast Brazil Coast', type: 'Tourism Runoff', severity: 'Moderate', affectedSpecies: ['Hawksbill Turtle', 'Reef Fish'], impact: '560 km² affected', techSolution: 'Sustainable tourism infrastructure', conservation: 'TAMAR Sea Turtle Conservation Program' },
{ id: 'pz-009', lat: 60.0, lng: 5.0, level: 'good' as const, name: 'Norwegian Fjords', type: 'Clean Zone', severity: 'None', affectedSpecies: [], impact: 'Pristine ecosystem', techSolution: 'Maintained through strict environmental regulations', conservation: 'Norwegian Marine Protected Areas Network' },
{ id: 'pz-010', lat: -17.0, lng: -149.5, level: 'good' as const, name: 'French Polynesia', type: 'Clean Zone', severity: 'None', affectedSpecies: [], impact: 'Thriving reef ecosystem', techSolution: 'Remote location with minimal human impact', conservation: 'Polynesian Coral Reef Initiative' },
{ id: 'pz-011', lat: -62.0, lng: -55.0, level: 'good' as const, name: 'Antarctic Peninsula', type: 'Clean Zone', severity: 'None', affectedSpecies: [], impact: "World\'s cleanest waters", techSolution: 'Antarctic Treaty environmental protections', conservation: 'CCAMLR Antarctic Marine Living Resources' }];


const ZONE_COLORS: Record<string, string> = { good: '#22c55e', moderate: '#eab308', high: '#ef4444' };
const ZONE_RADIUS: Record<string, number> = { good: 220000, moderate: 160000, high: 180000 };

export type WildlifeMarker = typeof WILDLIFE_MARKERS[0];
export type PollutionZone = typeof POLLUTION_ZONES_DATA[0];

interface LeafletMapProps {
  onWildlifeClick: (marker: WildlifeMarker) => void;
  onZoneClick: (zone: PollutionZone) => void;
}

export default function LeafletMap({ onWildlifeClick, onZoneClick }: LeafletMapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<unknown>(null);
  const initializedRef = useRef(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let m: any = null;
    let ro: ResizeObserver | null = null;
    const timers: ReturnType<typeof setTimeout>[] = [];

    import('leaflet').then((Lmod) => {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const L = (Lmod as any).default ?? Lmod;
      if (!container || !container.isConnected || initializedRef.current) return;

      // Clear stale leaflet state
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const c = container as any;
      if (c._leaflet_id != null) delete c._leaflet_id;
      initializedRef.current = true;

      m = L.map(container, {
        center: [15, 10],
        zoom: 2,
        minZoom: 2,
        maxZoom: 12,
        zoomControl: true,
        attributionControl: true,
        scrollWheelZoom: true,
        worldCopyJump: false
      });
      mapRef.current = m;

      // Dark ocean tile layer
      L.tileLayer(
      `https://basemaps.cartocdn.com/rastertiles/dark_all/{z}/{x}/{y}{r}.png?key=${process.env.NEXT_PUBLIC_CARTO_API_KEY}`,
      {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
        maxZoom: 19,
        detectRetina: true
      }
      ).addTo(m);

      // Staggered invalidateSize calls
      [0, 100, 300, 700, 1500].forEach((delay) => {
        const t = setTimeout(() => {
          if (m && m.invalidateSize) m.invalidateSize({ animate: false, pan: false });
        }, delay);
        timers.push(t);
      });

      // ResizeObserver
      if (typeof ResizeObserver !== 'undefined') {
        ro = new ResizeObserver(() => {
          if (m && m.invalidateSize) m.invalidateSize({ animate: false, pan: false });
        });
        ro.observe(container);
      }

      // ── Pollution zones ──────────────────────────────────────────────
      POLLUTION_ZONES_DATA.forEach((zone) => {
        const color = ZONE_COLORS[zone.level] ?? '#22c55e';
        const radius = ZONE_RADIUS[zone.level] ?? 150000;
        const fillOpacity = zone.level === 'high' ? 0.18 : zone.level === 'moderate' ? 0.14 : 0.12;

        const circle = L.circle([zone.lat, zone.lng], {
          color, fillColor: color, fillOpacity, weight: 1.5, opacity: 0.75, radius
        }).addTo(m);

        circle.on('click', () => onZoneClick(zone));
        circle.on('mouseover', () => circle.setStyle({ fillOpacity: fillOpacity + 0.1, weight: 2.5, opacity: 1 }));
        circle.on('mouseout', () => circle.setStyle({ fillOpacity, weight: 1.5, opacity: 0.75 }));
      });

      // ── Wildlife markers ─────────────────────────────────────────────
      WILDLIFE_MARKERS.forEach((wl, idx) => {
        const animDelay = (idx * 0.35 % 2).toFixed(2);
        const icon = L.divIcon({
          html: `<div class="wlm-wrap" style="--glow:${wl.glowColor};--delay:${animDelay}s;"><div class="wlm-ring"></div><div class="wlm-ring wlm-ring2"></div><div class="wlm-inner"><span class="wlm-emoji">${wl.emoji}</span></div></div>`,
          className: '',
          iconSize: [52, 52],
          iconAnchor: [26, 26],
          popupAnchor: [0, -30]
        });

        const marker = L.marker([wl.lat, wl.lng], { icon }).addTo(m);
        marker.on('click', () => onWildlifeClick(wl));
        marker.bindTooltip(
          `<div style="background:rgba(5,15,35,0.97);color:#e2f4ff;padding:6px 12px;border-radius:8px;border:1px solid ${wl.glowColor}66;font-size:12px;font-weight:700;white-space:nowrap;">${wl.emoji} ${wl.name}</div>`,
          { permanent: false, direction: 'top', className: 'wlm-tip', offset: [0, -8] }
        );
      });
    });

    return () => {
      timers.forEach(clearTimeout);
      if (ro) ro.disconnect();
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const inst = mapRef.current as any;
      if (inst) {
        try {inst.remove();} catch {/* ignore */}
        mapRef.current = null;
      }
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const c = container as any;
      if (c._leaflet_id != null) delete c._leaflet_id;
      initializedRef.current = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      <style>{`
        @import url('https://unpkg.com/leaflet@1.9.4/dist/leaflet.css');

        .leaflet-container {
          background: #020b18 !important;
          font-family: inherit !important;
          width: 100% !important;
          height: 100% !important;
        }
        .leaflet-control-zoom {
          border: 1px solid rgba(0,200,255,0.25) !important;
          border-radius: 12px !important;
          overflow: hidden !important;
          box-shadow: 0 4px 20px rgba(0,0,0,0.5) !important;
        }
        .leaflet-control-zoom-in,
        .leaflet-control-zoom-out {
          background: rgba(5,15,35,0.95) !important;
          color: #00d4ff !important;
          border: none !important;
          border-bottom: 1px solid rgba(0,200,255,0.15) !important;
          font-size: 18px !important;
          width: 38px !important;
          height: 38px !important;
          line-height: 38px !important;
          transition: background 0.2s !important;
        }
        .leaflet-control-zoom-in:hover,
        .leaflet-control-zoom-out:hover {
          background: rgba(0,212,255,0.12) !important;
        }
        .leaflet-control-attribution {
          background: rgba(2,11,24,0.85) !important;
          color: #4a7a8a !important;
          font-size: 10px !important;
          border-radius: 6px !important;
          border: 1px solid rgba(0,200,255,0.1) !important;
          padding: 2px 8px !important;
        }
        .leaflet-control-attribution a { color: #00b4d8 !important; }
        .leaflet-attribution-flag { display: none !important; }
        .wlm-tip { background: transparent !important; border: none !important; box-shadow: none !important; padding: 0 !important; }
        .wlm-tip::before { display: none !important; }

        .wlm-wrap {
          position: relative; width: 52px; height: 52px;
          display: flex; align-items: center; justify-content: center;
          cursor: pointer;
          animation: wlmFloat 3s ease-in-out infinite;
          animation-delay: var(--delay, 0s);
        }
        .wlm-ring {
          position: absolute; inset: 0; border-radius: 50%;
          background: var(--glow, #00d4ff); opacity: 0.22;
          animation: wlmPulse 2.4s ease-out infinite;
          animation-delay: var(--delay, 0s);
        }
        .wlm-ring2 {
          animation-delay: calc(var(--delay, 0s) + 1.2s);
          opacity: 0.12;
        }
        .wlm-inner {
          position: relative; z-index: 2;
          width: 38px; height: 38px; border-radius: 50%;
          background: rgba(5,15,35,0.92);
          border: 2px solid var(--glow, #00d4ff);
          box-shadow: 0 0 12px var(--glow, #00d4ff), 0 0 24px rgba(0,0,0,0.6);
          display: flex; align-items: center; justify-content: center;
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }
        .wlm-wrap:hover .wlm-inner {
          transform: scale(1.18);
          box-shadow: 0 0 22px var(--glow, #00d4ff), 0 0 44px rgba(0,0,0,0.7);
        }
        .wlm-emoji { font-size: 18px; line-height: 1; display: block; }

        @keyframes wlmFloat {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-5px); }
        }
        @keyframes wlmPulse {
          0% { transform: scale(0.8); opacity: 0.22; }
          70% { transform: scale(1.9); opacity: 0; }
          100% { transform: scale(1.9); opacity: 0; }
        }
      `}</style>
      <div
        ref={containerRef}
        style={{
          width: '100%',
          height: '100%',
          minHeight: '560px',
          background: '#020b18',
          display: 'block',
          position: 'relative'
        }}
        aria-label="Interactive world map showing ocean pollution zones and marine wildlife" />
      
    </>);

}