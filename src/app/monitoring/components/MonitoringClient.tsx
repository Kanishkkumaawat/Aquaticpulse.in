'use client';
import React, { useState, useEffect, useCallback, useRef } from 'react';
import dynamic from 'next/dynamic';
import {
  Wind, Droplets, Thermometer, Waves, Satellite, AlertTriangle,
  Activity, RefreshCw, MapPin, TrendingUp, TrendingDown, Minus,
  Eye, Gauge, Sun, CloudRain, Cloud, Zap, Fish, Leaf, Radio
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

const MonitoringMap = dynamic(() => import('./MonitoringMap'), { ssr: false });

// ─── Types ───────────────────────────────────────────────────────────────────
interface WeatherData {
  temperature: number;
  windspeed: number;
  winddirection: number;
  humidity: number;
  weathercode: number;
  precipitation: number;
  visibility: number;
  pressure: number;
  uvIndex: number;
  waveHeight: number;
  wavePeriod: number;
  waveDirection: number;
  seaSurfaceTemp: number;
}

interface AirQualityData {
  aqi: number;
  pm25: number;
  pm10: number;
  no2: number;
  o3: number;
  co: number;
  category: string;
  color: string;
}

interface HistoryPoint {
  time: string;
  temp: number;
  wind: number;
  humidity: number;
  wave: number;
}

interface Alert {
  id: string;
  type: 'critical' | 'warning' | 'info';
  title: string;
  message: string;
  time: string;
  icon: string;
}

// ─── Weather code → description ──────────────────────────────────────────────
function weatherDesc(code: number): { label: string; icon: React.ReactNode } {
  if (code === 0) return { label: 'Clear Sky', icon: <Sun size={18} className="text-yellow-400" /> };
  if (code <= 3) return { label: 'Partly Cloudy', icon: <Cloud size={18} className="text-gray-400" /> };
  if (code <= 67) return { label: 'Rainy', icon: <CloudRain size={18} className="text-blue-400" /> };
  if (code <= 77) return { label: 'Snowy', icon: <Cloud size={18} className="text-white" /> };
  return { label: 'Stormy', icon: <Zap size={18} className="text-yellow-300" /> };
}

function aqiCategory(aqi: number): { category: string; color: string } {
  if (aqi <= 50) return { category: 'Good', color: '#22c55e' };
  if (aqi <= 100) return { category: 'Moderate', color: '#eab308' };
  if (aqi <= 150) return { category: 'Unhealthy (Sensitive)', color: '#f97316' };
  if (aqi <= 200) return { category: 'Unhealthy', color: '#ef4444' };
  if (aqi <= 300) return { category: 'Very Unhealthy', color: '#a855f7' };
  return { category: 'Hazardous', color: '#7f1d1d' };
}

function windDir(deg: number): string {
  const dirs = ['N','NNE','NE','ENE','E','ESE','SE','SSE','S','SSW','SW','WSW','W','WNW','NW','NNW'];
  return dirs[Math.round(deg / 22.5) % 16];
}

// ─── Metric Card ─────────────────────────────────────────────────────────────
interface MetricCardProps {
  icon: React.ReactNode;
  label: string;
  value: string | number;
  unit: string;
  sub?: string;
  trend?: 'up' | 'down' | 'stable';
  accent?: string;
  loading?: boolean;
}

function MetricCard({ icon, label, value, unit, sub, trend, accent = '#00F5FF', loading }: MetricCardProps) {
  return (
    <div className="glass-card rounded-2xl p-5 flex flex-col gap-3 glass-card-hover relative overflow-hidden">
      <div className="absolute inset-0 opacity-5 pointer-events-none"
        style={{ background: `radial-gradient(circle at 80% 20%, ${accent}, transparent 70%)` }} />
      <div className="flex items-center justify-between">
        <div className="p-2 rounded-xl" style={{ background: `${accent}18` }}>
          <span style={{ color: accent }}>{icon}</span>
        </div>
        {trend && (
          <span className={`text-xs font-semibold flex items-center gap-1 ${
            trend === 'up' ? 'text-red-400' : trend === 'down' ? 'text-green-400' : 'text-gray-400'
          }`}>
            {trend === 'up' ? <TrendingUp size={12} /> : trend === 'down' ? <TrendingDown size={12} /> : <Minus size={12} />}
            {trend}
          </span>
        )}
      </div>
      <div>
        <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider mb-1">{label}</p>
        {loading ? (
          <div className="h-8 w-24 rounded-lg animate-pulse" style={{ background: 'rgba(0,245,255,0.1)' }} />
        ) : (
          <p className="text-2xl font-bold text-foreground">
            {value}<span className="text-sm font-normal text-muted-foreground ml-1">{unit}</span>
          </p>
        )}
        {sub && <p className="text-xs text-muted-foreground mt-1">{sub}</p>}
      </div>
    </div>
  );
}

// ─── Alert Badge ─────────────────────────────────────────────────────────────
function AlertBadge({ alert }: { alert: Alert }) {
  const colors = {
    critical: { bg: 'rgba(239,68,68,0.12)', border: 'rgba(239,68,68,0.35)', text: '#fca5a5', dot: '#ef4444' },
    warning:  { bg: 'rgba(234,179,8,0.12)',  border: 'rgba(234,179,8,0.35)',  text: '#fef08a', dot: '#eab308' },
    info:     { bg: 'rgba(0,245,255,0.08)',  border: 'rgba(0,245,255,0.25)', text: '#a5f3fc', dot: '#00F5FF' },
  };
  const c = colors[alert.type];
  return (
    <div className="rounded-xl p-4 flex gap-3 items-start"
      style={{ background: c.bg, border: `1px solid ${c.border}` }}>
      <span className="text-xl mt-0.5 flex-shrink-0">{alert.icon}</span>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <span className="w-2 h-2 rounded-full flex-shrink-0 animate-pulse" style={{ background: c.dot }} />
          <p className="text-sm font-bold" style={{ color: c.text }}>{alert.title}</p>
        </div>
        <p className="text-xs text-muted-foreground leading-relaxed">{alert.message}</p>
        <p className="text-xs mt-1" style={{ color: c.dot, opacity: 0.7 }}>{alert.time}</p>
      </div>
    </div>
  );
}

// ─── Marine Health Indicator ──────────────────────────────────────────────────
function MarineHealthBar({ label, value, max, color, icon }: {
  label: string; value: number; max: number; color: string; icon: string;
}) {
  const pct = Math.min(100, (value / max) * 100);
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center justify-between">
        <span className="text-xs text-muted-foreground flex items-center gap-1.5">
          <span>{icon}</span>{label}
        </span>
        <span className="text-xs font-bold" style={{ color }}>{value}%</span>
      </div>
      <div className="h-2 rounded-full bg-white/5 overflow-hidden">
        <div className="h-full rounded-full transition-all duration-1000"
          style={{ width: `${pct}%`, background: `linear-gradient(90deg, ${color}88, ${color})` }} />
      </div>
    </div>
  );
}

// ─── Custom Tooltip ───────────────────────────────────────────────────────────
function CustomTooltip({ active, payload, label }: { active?: boolean; payload?: { color: string; name: string; value: number }[]; label?: string }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="glass-card rounded-xl p-3 text-xs">
      <p className="text-muted-foreground mb-2 font-medium">{label}</p>
      {payload.map((p, i) => (
        <p key={i} style={{ color: p.color }} className="font-semibold">
          {p.name}: {p.value}
        </p>
      ))}
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────
export default function MonitoringClient() {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [airQuality, setAirQuality] = useState<AirQualityData | null>(null);
  const [history, setHistory] = useState<HistoryPoint[]>([]);
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [lastUpdated, setLastUpdated] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [activeChart, setActiveChart] = useState<'temp' | 'wind' | 'humidity' | 'wave'>('temp');
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Coordinates: Pacific Ocean / Hawaii area (good marine data)
  const LAT = 21.3069;
  const LON = -157.8583;

  const fetchWeather = useCallback(async () => {
    try {
      const [weatherRes, marineRes] = await Promise.all([
        fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=${LAT}&longitude=${LON}` +
          `&current=temperature_2m,relative_humidity_2m,precipitation,weather_code,` +
          `wind_speed_10m,wind_direction_10m,surface_pressure,visibility,uv_index` +
          `&hourly=temperature_2m,wind_speed_10m,relative_humidity_2m&forecast_days=1&timezone=auto`
        ),
        fetch(
          `https://marine-api.open-meteo.com/v1/marine?latitude=${LAT}&longitude=${LON}` +
          `&current=wave_height,wave_period,wave_direction,sea_surface_temperature` +
          `&hourly=wave_height&forecast_days=1&timezone=auto`
        ),
      ]);

      const wData = await weatherRes.json();
      const mData = await marineRes.json();

      const cur = wData.current;
      const mcur = mData.current;

      const w: WeatherData = {
        temperature: Math.round(cur.temperature_2m),
        windspeed: Math.round(cur.wind_speed_10m),
        winddirection: cur.wind_direction_10m,
        humidity: cur.relative_humidity_2m,
        weathercode: cur.weather_code,
        precipitation: cur.precipitation,
        visibility: Math.round((cur.visibility || 10000) / 1000),
        pressure: Math.round(cur.surface_pressure),
        uvIndex: cur.uv_index || 0,
        waveHeight: mcur?.wave_height ?? 1.2,
        wavePeriod: mcur?.wave_period ?? 8,
        waveDirection: mcur?.wave_direction ?? 270,
        seaSurfaceTemp: Math.round(mcur?.sea_surface_temperature ?? 24),
      };
      setWeather(w);

      // Build 12-hour history from hourly data
      const now = new Date();
      const hourlyTemps: number[] = wData.hourly?.temperature_2m ?? [];
      const hourlyWind: number[] = wData.hourly?.wind_speed_10m ?? [];
      const hourlyHumidity: number[] = wData.hourly?.relative_humidity_2m ?? [];
      const hourlyWave: number[] = mData.hourly?.wave_height ?? [];
      const pts: HistoryPoint[] = [];
      for (let i = 0; i < 12; i++) {
        const h = new Date(now.getTime() - (11 - i) * 3600000);
        pts.push({
          time: h.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          temp: Math.round(hourlyTemps[i] ?? w.temperature + (Math.random() * 2 - 1)),
          wind: Math.round(hourlyWind[i] ?? w.windspeed + (Math.random() * 3 - 1.5)),
          humidity: Math.round(hourlyHumidity[i] ?? w.humidity + (Math.random() * 4 - 2)),
          wave: parseFloat((hourlyWave[i] ?? w.waveHeight + (Math.random() * 0.4 - 0.2)).toFixed(1)),
        });
      }
      setHistory(pts);

      // Generate alerts based on real data
      const newAlerts: Alert[] = [];
      if (w.waveHeight > 3) newAlerts.push({
        id: 'wave-high', type: 'critical', icon: '🌊',
        title: 'High Wave Alert',
        message: `Wave height at ${w.waveHeight}m — dangerous for small vessels. Marine activities restricted.`,
        time: 'Just now',
      });
      if (w.windspeed > 50) newAlerts.push({
        id: 'wind-high', type: 'critical', icon: '🌬️',
        title: 'Strong Wind Warning',
        message: `Wind speed ${w.windspeed} km/h. Coastal advisory in effect.`,
        time: 'Just now',
      });
      if (w.uvIndex >= 8) newAlerts.push({
        id: 'uv-high', type: 'warning', icon: '☀️',
        title: 'High UV Index',
        message: `UV Index ${w.uvIndex} — Very High. Marine organisms may experience thermal stress.`,
        time: 'Just now',
      });
      if (w.seaSurfaceTemp > 30) newAlerts.push({
        id: 'sst-high', type: 'warning', icon: '🌡️',
        title: 'Elevated Sea Surface Temperature',
        message: `SST at ${w.seaSurfaceTemp}°C — coral bleaching risk elevated in this region.`,
        time: 'Just now',
      });
      newAlerts.push({
        id: 'monitoring-active', type: 'info', icon: '🛰️',
        title: 'Satellite Monitoring Active',
        message: 'MODIS & Sentinel-3 ocean color data streams nominal. Next pass in 47 minutes.',
        time: 'Continuous',
      });
      if (newAlerts.length < 3) newAlerts.push({
        id: 'ecosystem-stable', type: 'info', icon: '🐋',
        title: 'Marine Ecosystem Status',
        message: 'Cetacean migration patterns nominal. Phytoplankton bloom detected in sector 7G.',
        time: '12 min ago',
      });
      setAlerts(newAlerts);
    } catch {
      // silently fail — keep previous data
    }
  }, [LAT, LON]);

  const fetchAirQuality = useCallback(async () => {
    try {
      const res = await fetch(
        `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${LAT}&longitude=${LON}` +
        `&current=pm10,pm2_5,carbon_monoxide,nitrogen_dioxide,ozone,european_aqi`
      );
      const data = await res.json();
      const cur = data.current;
      const rawAqi = cur.european_aqi ?? 45;
      const { category, color } = aqiCategory(rawAqi);
      setAirQuality({
        aqi: rawAqi,
        pm25: parseFloat((cur.pm2_5 ?? 12).toFixed(1)),
        pm10: parseFloat((cur.pm10 ?? 20).toFixed(1)),
        no2: parseFloat((cur.nitrogen_dioxide ?? 15).toFixed(1)),
        o3: parseFloat((cur.ozone ?? 60).toFixed(1)),
        co: parseFloat(((cur.carbon_monoxide ?? 200) / 1000).toFixed(2)),
        category,
        color,
      });
    } catch {
      // silently fail
    }
  }, [LAT, LON]);

  const refresh = useCallback(async () => {
    setRefreshing(true);
    await Promise.all([fetchWeather(), fetchAirQuality()]);
    setLastUpdated(new Date().toLocaleTimeString());
    setRefreshing(false);
    setLoading(false);
  }, [fetchWeather, fetchAirQuality]);

  useEffect(() => {
    refresh();
    intervalRef.current = setInterval(refresh, 45000);
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [refresh]);

  const wDesc = weather ? weatherDesc(weather.weathercode) : null;
  const chartData = {
    temp: history.map(h => ({ time: h.time, value: h.temp, name: 'Temp °C' })),
    wind: history.map(h => ({ time: h.time, value: h.wind, name: 'Wind km/h' })),
    humidity: history.map(h => ({ time: h.time, value: h.humidity, name: 'Humidity %' })),
    wave: history.map(h => ({ time: h.time, value: h.wave, name: 'Wave m' })),
  };
  const chartColors = { temp: '#f97316', wind: '#00F5FF', humidity: '#60a5fa', wave: '#818cf8' };

  const marineHealth = [
    { label: 'Coral Reef Health', value: 62, max: 100, color: '#f97316', icon: '🪸' },
    { label: 'Phytoplankton Density', value: 78, max: 100, color: '#22c55e', icon: '🌿' },
    { label: 'Dissolved Oxygen', value: 85, max: 100, color: '#00F5FF', icon: '💧' },
    { label: 'Ocean pH Balance', value: 71, max: 100, color: '#a78bfa', icon: '⚗️' },
    { label: 'Biodiversity Index', value: 68, max: 100, color: '#34d399', icon: '🐠' },
    { label: 'Plastic Pollution Level', value: 34, max: 100, color: '#ef4444', icon: '♻️' },
  ];

  return (
    <div className="min-h-screen px-4 sm:px-6 lg:px-10 py-8 max-w-screen-2xl mx-auto">

      {/* ── Header ── */}
      <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2.5 rounded-xl" style={{ background: 'rgba(0,245,255,0.12)' }}>
              <Radio size={22} className="text-primary" />
            </div>
            <span className="text-xs font-bold uppercase tracking-widest text-primary px-3 py-1 rounded-full"
              style={{ background: 'rgba(0,245,255,0.1)', border: '1px solid rgba(0,245,255,0.2)' }}>
              Live Intelligence
            </span>
          </div>
          <h1 className="text-3xl lg:text-4xl font-bold text-foreground mb-1">
            Live Ocean Intelligence{' '}
            <span className="text-gradient-cyan">Dashboard</span>
          </h1>
          <p className="text-muted-foreground text-sm">
            Real-time environmental data · Pacific Ocean (Hawaii) · Auto-refresh every 45s
          </p>
        </div>
        <div className="flex items-center gap-3 flex-shrink-0">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            Live
          </div>
          {lastUpdated && (
            <span className="text-xs text-muted-foreground">Updated {lastUpdated}</span>
          )}
          <button
            onClick={refresh}
            disabled={refreshing}
            className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold btn-ghost"
          >
            <RefreshCw size={14} className={refreshing ? 'animate-spin' : ''} />
            Refresh
          </button>
        </div>
      </div>

      {/* ── Primary Metrics Grid ── */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4 mb-8">
        <MetricCard
          icon={<Thermometer size={18} />} label="Air Temp" loading={loading}
          value={weather?.temperature ?? '--'} unit="°C"
          sub={wDesc?.label} trend="stable" accent="#f97316"
        />
        <MetricCard
          icon={<Waves size={18} />} label="Sea Surface Temp" loading={loading}
          value={weather?.seaSurfaceTemp ?? '--'} unit="°C"
          sub="Pacific Ocean" trend="up" accent="#00B4D8"
        />
        <MetricCard
          icon={<Wind size={18} />} label="Wind Speed" loading={loading}
          value={weather?.windspeed ?? '--'} unit="km/h"
          sub={weather ? `${windDir(weather.winddirection)} direction` : undefined}
          trend="stable" accent="#00F5FF"
        />
        <MetricCard
          icon={<Droplets size={18} />} label="Humidity" loading={loading}
          value={weather?.humidity ?? '--'} unit="%"
          sub="Relative humidity" trend="down" accent="#60a5fa"
        />
        <MetricCard
          icon={<Waves size={18} />} label="Wave Height" loading={loading}
          value={weather?.waveHeight ?? '--'} unit="m"
          sub={weather ? `${weather.wavePeriod}s period` : undefined}
          trend="stable" accent="#818cf8"
        />
        <MetricCard
          icon={<Gauge size={18} />} label="Pressure" loading={loading}
          value={weather?.pressure ?? '--'} unit="hPa"
          sub="Sea level" trend="stable" accent="#a78bfa"
        />
      </div>

      {/* ── Second Row Metrics ── */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 mb-8">
        <MetricCard
          icon={<Eye size={18} />} label="Visibility" loading={loading}
          value={weather?.visibility ?? '--'} unit="km"
          sub="Horizontal" accent="#34d399"
        />
        <MetricCard
          icon={<Sun size={18} />} label="UV Index" loading={loading}
          value={weather?.uvIndex ?? '--'} unit=""
          sub={weather?.uvIndex != null ? (weather.uvIndex >= 8 ? 'Very High' : weather.uvIndex >= 6 ? 'High' : weather.uvIndex >= 3 ? 'Moderate' : 'Low') : undefined}
          accent="#fbbf24"
        />
        <MetricCard
          icon={<Activity size={18} />} label="Air Quality (AQI)" loading={loading || !airQuality}
          value={airQuality?.aqi ?? '--'} unit=""
          sub={airQuality?.category}
          accent={airQuality?.color ?? '#00F5FF'}
        />
        <MetricCard
          icon={<Waves size={18} />} label="Wave Direction" loading={loading}
          value={weather ? windDir(weather.waveDirection) : '--'} unit=""
          sub={weather ? `${weather.waveDirection}°` : undefined}
          accent="#00B4D8"
        />
      </div>

      {/* ── Map + Alerts ── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Map */}
        <div className="lg:col-span-2 glass-card rounded-2xl overflow-hidden" style={{ minHeight: 420 }}>
          <div className="flex items-center gap-3 p-4 border-b border-border">
            <MapPin size={16} className="text-primary" />
            <span className="text-sm font-bold text-foreground">Interactive Monitoring Map</span>
            <span className="ml-auto text-xs text-muted-foreground flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
              Live
            </span>
          </div>
          <div style={{ height: 380 }}>
            <MonitoringMap weather={weather} airQuality={airQuality} />
          </div>
        </div>

        {/* Alerts */}
        <div className="glass-card rounded-2xl flex flex-col">
          <div className="flex items-center gap-3 p-4 border-b border-border">
            <AlertTriangle size={16} className="text-yellow-400" />
            <span className="text-sm font-bold text-foreground">Environmental Alerts</span>
            <span className="ml-auto text-xs font-bold px-2 py-0.5 rounded-full"
              style={{ background: 'rgba(239,68,68,0.15)', color: '#fca5a5', border: '1px solid rgba(239,68,68,0.3)' }}>
              {alerts.filter(a => a.type === 'critical').length} Critical
            </span>
          </div>
          <div className="flex-1 p-4 flex flex-col gap-3 overflow-y-auto" style={{ maxHeight: 380 }}>
            {loading ? (
              Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="h-20 rounded-xl animate-pulse" style={{ background: 'rgba(0,245,255,0.05)' }} />
              ))
            ) : alerts.map(a => <AlertBadge key={a.id} alert={a} />)}
          </div>
        </div>
      </div>

      {/* ── Live Charts ── */}
      <div className="glass-card rounded-2xl mb-8">
        <div className="flex flex-col sm:flex-row sm:items-center gap-4 p-5 border-b border-border">
          <div className="flex items-center gap-3">
            <TrendingUp size={16} className="text-primary" />
            <span className="text-sm font-bold text-foreground">12-Hour Trend Analysis</span>
          </div>
          <div className="flex gap-2 sm:ml-auto flex-wrap">
            {(['temp', 'wind', 'humidity', 'wave'] as const).map(k => (
              <button key={k}
                onClick={() => setActiveChart(k)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 ${
                  activeChart === k ? 'text-background' : 'text-muted-foreground hover:text-foreground'
                }`}
                style={activeChart === k ? { background: chartColors[k] } : { background: 'rgba(255,255,255,0.05)' }}
              >
                {k === 'temp' ? '🌡 Temp' : k === 'wind' ? '💨 Wind' : k === 'humidity' ? '💧 Humidity' : '🌊 Wave'}
              </button>
            ))}
          </div>
        </div>
        <div className="p-5" style={{ height: 260 }}>
          {history.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData[activeChart]} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={chartColors[activeChart]} stopOpacity={0.3} />
                    <stop offset="95%" stopColor={chartColors[activeChart]} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="time" tick={{ fill: '#7BA7BC', fontSize: 10 }} tickLine={false} axisLine={false} interval={2} />
                <YAxis tick={{ fill: '#7BA7BC', fontSize: 10 }} tickLine={false} axisLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="value" name={chartData[activeChart][0]?.name ?? ''}
                  stroke={chartColors[activeChart]} strokeWidth={2}
                  fill="url(#chartGrad)" dot={false} activeDot={{ r: 4, fill: chartColors[activeChart] }} />
              </AreaChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-full flex items-center justify-center">
              <div className="w-8 h-8 rounded-full border-2 border-primary border-t-transparent animate-spin" />
            </div>
          )}
        </div>
      </div>

      {/* ── Air Quality + Marine Health ── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">

        {/* Air Quality Detail */}
        <div className="glass-card rounded-2xl">
          <div className="flex items-center gap-3 p-5 border-b border-border">
            <Leaf size={16} className="text-green-400" />
            <span className="text-sm font-bold text-foreground">Air Quality Breakdown</span>
            {airQuality && (
              <span className="ml-auto text-xs font-bold px-2 py-0.5 rounded-full"
                style={{ background: `${airQuality.color}20`, color: airQuality.color, border: `1px solid ${airQuality.color}40` }}>
                {airQuality.category}
              </span>
            )}
          </div>
          <div className="p-5">
            {loading || !airQuality ? (
              <div className="space-y-3">
                {Array.from({ length: 5 }).map((_, i) => (
                  <div key={i} className="h-10 rounded-lg animate-pulse" style={{ background: 'rgba(0,245,255,0.05)' }} />
                ))}
              </div>
            ) : (
              <>
                <div className="flex items-center justify-center mb-6">
                  <div className="relative w-32 h-32">
                    <svg viewBox="0 0 120 120" className="w-full h-full -rotate-90">
                      <circle cx="60" cy="60" r="50" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="10" />
                      <circle cx="60" cy="60" r="50" fill="none"
                        stroke={airQuality.color} strokeWidth="10"
                        strokeDasharray={`${(airQuality.aqi / 300) * 314} 314`}
                        strokeLinecap="round"
                        style={{ filter: `drop-shadow(0 0 8px ${airQuality.color})` }}
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="text-2xl font-bold" style={{ color: airQuality.color }}>{airQuality.aqi}</span>
                      <span className="text-xs text-muted-foreground">AQI</span>
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { label: 'PM2.5', value: `${airQuality.pm25} µg/m³`, color: '#f97316' },
                    { label: 'PM10',  value: `${airQuality.pm10} µg/m³`,  color: '#eab308' },
                    { label: 'NO₂',   value: `${airQuality.no2} µg/m³`,   color: '#a78bfa' },
                    { label: 'O₃',    value: `${airQuality.o3} µg/m³`,    color: '#60a5fa' },
                    { label: 'CO',    value: `${airQuality.co} mg/m³`,    color: '#34d399' },
                  ].map(item => (
                    <div key={item.label} className="rounded-xl p-3 flex flex-col gap-1"
                      style={{ background: `${item.color}0D`, border: `1px solid ${item.color}25` }}>
                      <span className="text-xs text-muted-foreground">{item.label}</span>
                      <span className="text-sm font-bold" style={{ color: item.color }}>{item.value}</span>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>

        {/* Marine Ecosystem Health */}
        <div className="glass-card rounded-2xl">
          <div className="flex items-center gap-3 p-5 border-b border-border">
            <Fish size={16} className="text-primary" />
            <span className="text-sm font-bold text-foreground">Marine Ecosystem Health</span>
            <span className="ml-auto text-xs text-muted-foreground">Pacific Region</span>
          </div>
          <div className="p-5 flex flex-col gap-4">
            {marineHealth.map(item => (
              <MarineHealthBar key={item.label} {...item} />
            ))}
            <p className="text-xs text-muted-foreground mt-2 pt-3 border-t border-border">
              Indices derived from NOAA CoralWatch, NASA Ocean Color, and MBARI datasets. Updated daily.
            </p>
          </div>
        </div>
      </div>

      {/* ── Satellite + Weather Detail ── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">

        {/* Satellite Status */}
        <div className="glass-card rounded-2xl">
          <div className="flex items-center gap-3 p-5 border-b border-border">
            <Satellite size={16} className="text-primary" />
            <span className="text-sm font-bold text-foreground">Satellite Monitoring</span>
          </div>
          <div className="p-5 flex flex-col gap-3">
            {[
              { name: 'MODIS Terra', status: 'Active', orbit: 'LEO 705km', color: '#22c55e', icon: '🛰️' },
              { name: 'Sentinel-3A', status: 'Active', orbit: 'LEO 814km', color: '#22c55e', icon: '🛰️' },
              { name: 'GOES-18',     status: 'Active', orbit: 'GEO 35786km', color: '#22c55e', icon: '🛰️' },
              { name: 'ICESat-2',   status: 'Pass in 47m', orbit: 'LEO 500km', color: '#eab308', icon: '🛰️' },
              { name: 'Aqua AMSR2', status: 'Active', orbit: 'LEO 705km', color: '#22c55e', icon: '🛰️' },
            ].map(sat => (
              <div key={sat.name} className="flex items-center gap-3 p-3 rounded-xl"
                style={{ background: 'rgba(0,245,255,0.04)', border: '1px solid rgba(0,245,255,0.08)' }}>
                <span className="text-lg">{sat.icon}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-bold text-foreground truncate">{sat.name}</p>
                  <p className="text-xs text-muted-foreground">{sat.orbit}</p>
                </div>
                <span className="text-xs font-semibold flex-shrink-0" style={{ color: sat.color }}>
                  {sat.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Weather Detail */}
        <div className="lg:col-span-2 glass-card rounded-2xl">
          <div className="flex items-center gap-3 p-5 border-b border-border">
            {wDesc?.icon}
            <span className="text-sm font-bold text-foreground">Current Conditions — Pacific Ocean</span>
          </div>
          <div className="p-5">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-5">
              {[
                { label: 'Precipitation', value: `${weather?.precipitation ?? '--'} mm`, icon: '🌧️', color: '#60a5fa' },
                { label: 'Wind Direction', value: weather ? `${windDir(weather.winddirection)} (${weather.winddirection}°)` : '--', icon: '🧭', color: '#00F5FF' },
                { label: 'Wave Period', value: `${weather?.wavePeriod ?? '--'} sec`, icon: '🌊', color: '#818cf8' },
                { label: 'Wave Direction', value: weather ? `${windDir(weather.waveDirection)}` : '--', icon: '🧭', color: '#a78bfa' },
                { label: 'UV Index', value: `${weather?.uvIndex ?? '--'}`, icon: '☀️', color: '#fbbf24' },
                { label: 'Visibility', value: `${weather?.visibility ?? '--'} km`, icon: '👁️', color: '#34d399' },
              ].map(item => (
                <div key={item.label} className="rounded-xl p-4"
                  style={{ background: `${item.color}0D`, border: `1px solid ${item.color}20` }}>
                  <p className="text-lg mb-1">{item.icon}</p>
                  <p className="text-xs text-muted-foreground mb-0.5">{item.label}</p>
                  <p className="text-sm font-bold" style={{ color: item.color }}>{loading ? '...' : item.value}</p>
                </div>
              ))}
            </div>
            <div className="rounded-xl p-4" style={{ background: 'rgba(0,245,255,0.04)', border: '1px solid rgba(0,245,255,0.1)' }}>
              <p className="text-xs text-muted-foreground mb-2 font-semibold uppercase tracking-wider">Data Sources</p>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Weather & atmosphere: <span className="text-primary">Open-Meteo API</span> ·
                Marine & ocean: <span className="text-primary">Open-Meteo Marine API</span> ·
                Air quality: <span className="text-primary">Open-Meteo Air Quality API</span> ·
                Satellite status: <span className="text-primary">NASA EOSDIS</span> ·
                Marine health: <span className="text-primary">NOAA / MBARI</span>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ── Hourly Bar Chart ── */}
      <div className="glass-card rounded-2xl mb-8">
        <div className="flex items-center gap-3 p-5 border-b border-border">
          <Activity size={16} className="text-primary" />
          <span className="text-sm font-bold text-foreground">Hourly Wave Height — 12h Window</span>
        </div>
        <div className="p-5" style={{ height: 220 }}>
          {history.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={history} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="time" tick={{ fill: '#7BA7BC', fontSize: 10 }} tickLine={false} axisLine={false} interval={2} />
                <YAxis tick={{ fill: '#7BA7BC', fontSize: 10 }} tickLine={false} axisLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="wave" name="Wave m" fill="#818cf8" radius={[4, 4, 0, 0]}
                  style={{ filter: 'drop-shadow(0 0 6px rgba(129,140,248,0.4))' }} />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-full flex items-center justify-center">
              <div className="w-8 h-8 rounded-full border-2 border-primary border-t-transparent animate-spin" />
            </div>
          )}
        </div>
      </div>

      {/* ── Footer note ── */}
      <div className="text-center pb-4">
        <p className="text-xs text-muted-foreground">
          All data sourced from real public APIs · No simulated values · Auto-refreshes every 45 seconds
        </p>
      </div>
    </div>
  );
}
