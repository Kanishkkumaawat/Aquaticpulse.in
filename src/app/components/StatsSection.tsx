'use client';
import React, { useEffect, useRef, useState } from 'react';
import { Fish, AlertTriangle, Globe, Users, MapPin, Activity } from 'lucide-react';
import Icon from '@/components/ui/AppIcon';


const stats = [
  {
    id: 'stat-species',
    icon: Fish,
    value: 52847,
    suffix: '+',
    label: 'Marine Species Tracked',
    description: 'Catalogued across all ocean regions',
    color: 'text-primary',
    bgColor: 'bg-primary/10',
  },
  {
    id: 'stat-endangered',
    icon: AlertTriangle,
    value: 1414,
    suffix: '',
    label: 'Critically Endangered',
    description: 'Species requiring urgent intervention',
    color: 'text-red-400',
    bgColor: 'bg-red-400/10',
  },
  {
    id: 'stat-zones',
    icon: MapPin,
    value: 347,
    suffix: '',
    label: 'Active Pollution Zones',
    description: 'Real-time monitored ocean regions',
    color: 'text-yellow-400',
    bgColor: 'bg-yellow-400/10',
  },
  {
    id: 'stat-reports',
    icon: Activity,
    value: 18924,
    suffix: '',
    label: 'Pollution Reports Filed',
    description: 'Citizen submissions since 2022',
    color: 'text-secondary',
    bgColor: 'bg-secondary/10',
  },
  {
    id: 'stat-coverage',
    icon: Globe,
    value: 89,
    suffix: '%',
    label: 'Ocean Coverage',
    description: 'Percentage of ocean regions monitored',
    color: 'text-teal-400',
    bgColor: 'bg-teal-400/10',
  },
  {
    id: 'stat-volunteers',
    icon: Users,
    value: 6241,
    suffix: '+',
    label: 'Active Volunteers',
    description: 'Global citizen science network',
    color: 'text-purple-400',
    bgColor: 'bg-purple-400/10',
  },
];

function useCountUp(target: number, duration = 2000, startCounting: boolean) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!startCounting) return;
    let startTime: number | null = null;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration, startCounting]);
  return count;
}

function StatCard({ stat, startCounting }: { stat: typeof stats[0]; startCounting: boolean }) {
  const count = useCountUp(stat.value, 2000, startCounting);
  const Icon = stat.icon;

  return (
    <div className="glass-card glass-card-hover rounded-2xl p-6 flex flex-col gap-4">
      <div className={`w-12 h-12 rounded-xl ${stat.bgColor} flex items-center justify-center`}>
        <Icon size={22} className={stat.color} />
      </div>
      <div>
        <div
          className={`text-4xl font-800 ${stat.color} tabular-nums`}
          style={{ fontWeight: 800, fontVariantNumeric: 'tabular-nums' }}
        >
          {count.toLocaleString()}{stat.suffix}
        </div>
        <div className="text-base font-600 text-foreground mt-1" style={{ fontWeight: 600 }}>
          {stat.label}
        </div>
        <div className="text-sm text-muted-foreground mt-1">{stat.description}</div>
      </div>
    </div>
  );
}

export default function StatsSection() {
  const [startCounting, setStartCounting] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStartCounting(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-20 lg:py-28 section-gradient">
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-10">
        <div className="text-center mb-14">
          <span
            className="text-xs font-700 tracking-widest uppercase text-primary block mb-3"
            style={{ fontWeight: 700 }}
          >
            Global Impact
          </span>
          <h2
            className="text-3xl lg:text-5xl font-800 text-foreground"
            style={{ fontWeight: 800 }}
          >
            Numbers That Define Our{' '}
            <span className="text-gradient-cyan">Ocean Crisis</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 2xl:grid-cols-6 gap-5">
          {stats.map((stat) => (
            <StatCard key={stat.id} stat={stat} startCounting={startCounting} />
          ))}
        </div>
      </div>
    </section>
  );
}