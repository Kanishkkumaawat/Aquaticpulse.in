'use client';
import React, { useEffect, useRef } from 'react';

interface Location {
  lat: number;
  lng: number;
  label: string;
}

interface SpeciesMapProps {
  locations: Location[];
  speciesName: string;
}

export default function SpeciesMap({ locations, speciesName }: SpeciesMapProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<unknown>(null);
  const initializedRef = useRef(false);

  useEffect(() => {
    if (!mapRef.current) return;
    const container = mapRef.current as HTMLDivElement & { _leaflet_id?: number };

    import('leaflet').then((L) => {
      if (!container || !container.isConnected || initializedRef.current) return;
      if (container._leaflet_id !== undefined) {
        delete container._leaflet_id;
      }
      initializedRef.current = true;

      // Fix default icon paths
      // @ts-expect-error leaflet internal
      delete L.Icon.Default.prototype._getIconUrl;
      L.Icon.Default.mergeOptions({
        iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
        iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
        shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
      });

      // Calculate center from locations
      const avgLat = locations.reduce((sum, l) => sum + l.lat, 0) / locations.length;
      const avgLng = locations.reduce((sum, l) => sum + l.lng, 0) / locations.length;

      const map = L.map(container, {
        center: [avgLat, avgLng],
        zoom: locations.length === 1 ? 5 : 2,
        minZoom: 1,
        maxZoom: 12,
        zoomControl: true,
        attributionControl: true,
        scrollWheelZoom: false,
      });

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (mapInstanceRef as React.MutableRefObject<any>).current = map;

      L.tileLayer(
        'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png',
        {
          attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
          subdomains: 'abcd',
          maxZoom: 19,
        }
      ).addTo(map);

      // Add markers for each location
      locations.forEach((loc) => {
        const icon = L.divIcon({
          html: `
            <div style="position:relative;width:36px;height:36px;display:flex;align-items:center;justify-content:center;">
              <div style="position:absolute;inset:0;border-radius:50%;background:#00F5FF;opacity:0.15;animation:smPulse 2s ease-in-out infinite;"></div>
              <div style="position:absolute;inset:5px;border-radius:50%;background:rgba(10,22,40,0.95);border:2px solid #00F5FF;display:flex;align-items:center;justify-content:center;">
                <div style="width:6px;height:6px;border-radius:50%;background:#00F5FF;"></div>
              </div>
            </div>
          `,
          className: '',
          iconSize: [36, 36],
          iconAnchor: [18, 18],
        });

        const marker = L.marker([loc.lat, loc.lng], { icon }).addTo(map);
        marker.bindTooltip(
          `<div style="background:rgba(10,22,40,0.97);color:#E8F4FD;padding:6px 10px;border-radius:8px;border:1px solid rgba(0,245,255,0.3);font-family:sans-serif;font-size:11px;font-weight:600;pointer-events:none;">${loc.label}</div>`,
          { permanent: false, direction: 'top', className: 'leaflet-custom-tip' }
        );
      });

      // Fit bounds if multiple locations
      if (locations.length > 1) {
        const bounds = L.latLngBounds(locations.map((l) => [l.lat, l.lng] as [number, number]));
        map.fitBounds(bounds, { padding: [40, 40] });
      }

      setTimeout(() => { map.invalidateSize(); }, 100);
      setTimeout(() => { map.invalidateSize(); }, 400);

      if (typeof ResizeObserver !== 'undefined') {
        const ro = new ResizeObserver(() => { map.invalidateSize(); });
        ro.observe(container);
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        (mapInstanceRef as React.MutableRefObject<any>)._ro = ro;
      }
    });

    return () => {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const inst = (mapInstanceRef as React.MutableRefObject<any>).current;
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const ro = (mapInstanceRef as React.MutableRefObject<any>)._ro;
      if (ro) ro.disconnect();
      if (inst) {
        inst.remove();
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        (mapInstanceRef as React.MutableRefObject<any>).current = null;
      }
      if (container._leaflet_id !== undefined) {
        delete container._leaflet_id;
      }
      initializedRef.current = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      <style>{`
        @keyframes smPulse {
          0%, 100% { transform: scale(1); opacity: 0.15; }
          50% { transform: scale(1.6); opacity: 0.05; }
        }
        .leaflet-container {
          background: #0A1628 !important;
          font-family: inherit !important;
        }
        .leaflet-control-zoom {
          border: 1px solid rgba(0,245,255,0.2) !important;
          border-radius: 8px !important;
          overflow: hidden !important;
        }
        .leaflet-control-zoom-in,
        .leaflet-control-zoom-out {
          background: rgba(10,22,40,0.95) !important;
          color: #00F5FF !important;
          border: none !important;
          border-bottom: 1px solid rgba(0,245,255,0.15) !important;
          font-size: 16px !important;
          width: 30px !important;
          height: 30px !important;
          line-height: 30px !important;
        }
        .leaflet-control-zoom-in:hover,
        .leaflet-control-zoom-out:hover {
          background: rgba(0,245,255,0.1) !important;
          color: #00F5FF !important;
        }
        .leaflet-attribution-flag { display: none !important; }
        .leaflet-control-attribution {
          background: rgba(2,11,24,0.8) !important;
          color: #7BA7BC !important;
          font-size: 9px !important;
          border-radius: 4px !important;
        }
        .leaflet-control-attribution a { color: #00B4D8 !important; }
        .leaflet-custom-tip {
          background: transparent !important;
          border: none !important;
          box-shadow: none !important;
          padding: 0 !important;
        }
        .leaflet-custom-tip .leaflet-tooltip-content { display: none; }
      `}</style>
      <div
        ref={mapRef}
        style={{ width: '100%', height: '100%', minHeight: '380px', background: '#0A1628', display: 'block', position: 'relative' }}
        aria-label={`Map showing where ${speciesName} is mostly found`}
      />
    </>
  );
}
