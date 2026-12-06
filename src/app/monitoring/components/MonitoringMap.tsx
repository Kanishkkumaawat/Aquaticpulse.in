'use client';
import React, { useEffect, useRef } from 'react';

interface WeatherData {
  temperature: number;
  windspeed: number;
  humidity: number;
  waveHeight: number;
  seaSurfaceTemp: number;
}

interface AirQualityData {
  aqi: number;
  category: string;
  color: string;
}

interface Props {
  weather: WeatherData | null;
  airQuality: AirQualityData | null;
}

const MONITORING_STATIONS = [
  { id: 'hawaii', name: 'Hawaii Station', lat: 21.3069, lon: -157.8583, type: 'primary', emoji: '🌊', color: '#00F5FF' },
  { id: 'great-barrier', name: 'Great Barrier Reef', lat: -18.2871, lon: 147.6992, type: 'coral', emoji: '🪸', color: '#f97316' },
  { id: 'arctic', name: 'Arctic Monitoring', lat: 78.2232, lon: 15.6267, type: 'ice', emoji: '🧊', color: '#60a5fa' },
  { id: 'amazon-delta', name: 'Amazon Delta', lat: -0.4653, lon: -50.4, type: 'river', emoji: '🌿', color: '#22c55e' },
  { id: 'mariana', name: 'Mariana Trench', lat: 11.3733, lon: 142.5917, type: 'deep', emoji: '🌑', color: '#818cf8' },
  { id: 'galapagos', name: 'Galápagos Islands', lat: -0.9538, lon: -90.9656, type: 'biodiversity', emoji: '🐢', color: '#34d399' },
  { id: 'antarctic', name: 'Antarctic Station', lat: -77.8463, lon: 166.6863, type: 'ice', emoji: '🐧', color: '#a5f3fc' },
  { id: 'indian-ocean', name: 'Indian Ocean Hub', lat: -5.0, lon: 73.0, type: 'primary', emoji: '🐋', color: '#00B4D8' },
];

const POLLUTION_ZONES = [
  { lat: 30.0, lon: -140.0, radius: 800000, severity: 'high',   label: 'Great Pacific Garbage Patch', color: '#ef4444' },
  { lat: 22.0, lon: 120.0,  radius: 500000, severity: 'medium', label: 'South China Sea Runoff',       color: '#eab308' },
  { lat: 5.0,  lon: 3.0,    radius: 400000, severity: 'medium', label: 'Gulf of Guinea Pollution',     color: '#eab308' },
  { lat: 55.0, lon: 20.0,   radius: 300000, severity: 'low',    label: 'Baltic Sea Recovery Zone',     color: '#22c55e' },
];

export default function MonitoringMap({ weather, airQuality }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<unknown>(null);
  const cleanupRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || mapRef.current) return;

    let cancelled = false;

    import('leaflet').then((L) => {
      if (cancelled || !container || !container.isConnected) return;

      // Inject CSS
      if (!document.getElementById('leaflet-monitoring-css')) {
        const link = document.createElement('link');
        link.id = 'leaflet-monitoring-css';
        link.rel = 'stylesheet';
        link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
        document.head.appendChild(link);
      }

      const map = (L as typeof import('leaflet')).map(container, {
        center: [20, 0],
        zoom: 2,
        zoomControl: true,
        scrollWheelZoom: true,
        worldCopyJump: false,
        minZoom: 1,
        maxZoom: 10,
      });

      mapRef.current = map;

      // Dark ocean tiles
      (L as typeof import('leaflet')).tileLayer(
        'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png',
        {
          attribution: '© OpenStreetMap © CARTO',
          subdomains: 'abcd',
          maxZoom: 19,
        }
      ).addTo(map);

      // Pollution zones
      POLLUTION_ZONES.forEach(zone => {
        const circle = (L as typeof import('leaflet')).circle([zone.lat, zone.lon], {
          radius: zone.radius,
          color: zone.color,
          fillColor: zone.color,
          fillOpacity: 0.12,
          weight: 1.5,
          opacity: 0.6,
        }).addTo(map);

        circle.bindPopup(`
          <div style="padding:12px;min-width:200px;font-family:inherit">
            <p style="font-weight:700;color:#E8F4FD;margin-bottom:6px;font-size:13px">${zone.label}</p>
            <p style="color:${zone.color};font-size:12px;font-weight:600;margin-bottom:4px">
              Severity: ${zone.severity.toUpperCase()}
            </p>
            <p style="color:#7BA7BC;font-size:11px">
              Monitoring active · Satellite coverage nominal
            </p>
          </div>
        `);
      });

      // Monitoring station markers
      MONITORING_STATIONS.forEach(station => {
        const el = document.createElement('div');
        el.style.cssText = `
          width:44px;height:44px;display:flex;align-items:center;justify-content:center;
          font-size:22px;cursor:pointer;position:relative;
          animation:monitorFloat 4s ease-in-out infinite;
          filter:drop-shadow(0 0 8px ${station.color});
        `;
        el.innerHTML = station.emoji;

        // Pulse ring
        const ring = document.createElement('div');
        ring.style.cssText = `
          position:absolute;inset:-6px;border-radius:50%;
          border:2px solid ${station.color};opacity:0.5;
          animation:monitorPulse 2.5s ease-out infinite;
        `;
        el.appendChild(ring);

        if (!document.getElementById('monitor-keyframes')) {
          const style = document.createElement('style');
          style.id = 'monitor-keyframes';
          style.textContent = `
            @keyframes monitorFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
            @keyframes monitorPulse{0%{transform:scale(1);opacity:0.5}100%{transform:scale(2.2);opacity:0}}
          `;
          document.head.appendChild(style);
        }

        const icon = (L as typeof import('leaflet')).divIcon({
          html: el.outerHTML,
          className: '',
          iconSize: [44, 44],
          iconAnchor: [22, 22],
        });

        const marker = (L as typeof import('leaflet')).marker([station.lat, station.lon], { icon }).addTo(map);

        const sstVal = station.id === 'hawaii' && weather ? `${weather.seaSurfaceTemp}°C` : 'N/A';
        const waveVal = station.id === 'hawaii' && weather ? `${weather.waveHeight}m` : 'N/A';
        const aqiVal = station.id === 'hawaii' && airQuality ? `${airQuality.aqi} (${airQuality.category})` : 'N/A';

        marker.bindPopup(`
          <div style="padding:14px;min-width:220px;font-family:inherit">
            <div style="display:flex;align-items:center;gap:8px;margin-bottom:10px">
              <span style="font-size:20px">${station.emoji}</span>
              <div>
                <p style="font-weight:700;color:#E8F4FD;font-size:13px;margin:0">${station.name}</p>
                <p style="color:${station.color};font-size:11px;margin:0">${station.type.toUpperCase()} STATION</p>
              </div>
            </div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px">
              <div style="background:rgba(0,245,255,0.08);border-radius:8px;padding:8px">
                <p style="color:#7BA7BC;font-size:10px;margin:0 0 2px">Sea Surface Temp</p>
                <p style="color:#00F5FF;font-weight:700;font-size:12px;margin:0">${sstVal}</p>
              </div>
              <div style="background:rgba(0,245,255,0.08);border-radius:8px;padding:8px">
                <p style="color:#7BA7BC;font-size:10px;margin:0 0 2px">Wave Height</p>
                <p style="color:#818cf8;font-weight:700;font-size:12px;margin:0">${waveVal}</p>
              </div>
              <div style="background:rgba(0,245,255,0.08);border-radius:8px;padding:8px;grid-column:span 2">
                <p style="color:#7BA7BC;font-size:10px;margin:0 0 2px">Air Quality Index</p>
                <p style="color:#22c55e;font-weight:700;font-size:12px;margin:0">${aqiVal}</p>
              </div>
            </div>
          </div>
        `);
      });

      // Staggered invalidateSize
      const timers = [50, 200, 500, 1000, 2000].map(ms =>
        setTimeout(() => { if (map && container.isConnected) map.invalidateSize(); }, ms)
      );

      const ro = new ResizeObserver(() => { if (map && container.isConnected) map.invalidateSize(); });
      ro.observe(container);

      cleanupRef.current = () => {
        timers.forEach(clearTimeout);
        ro.disconnect();
        map.remove();
        mapRef.current = null;
      };
    });

    return () => {
      cancelled = true;
      if (cleanupRef.current) { cleanupRef.current(); cleanupRef.current = null; }
    };
  }, []);

  // Update popups when data changes — just invalidate size
  useEffect(() => {
    if (mapRef.current && containerRef.current?.isConnected) {
      (mapRef.current as import('leaflet').Map).invalidateSize();
    }
  }, [weather, airQuality]);

  return (
    <div
      ref={containerRef}
      style={{ width: '100%', height: '100%', background: '#0a1628' }}
    />
  );
}
