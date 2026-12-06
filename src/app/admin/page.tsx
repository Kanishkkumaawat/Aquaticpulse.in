'use client';
import React, { useState, useEffect, useCallback } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { AlertTriangle, Fish, Users, FileText, Search, Filter, Trash2, CheckSquare, Square, ChevronDown, Eye, Edit2, XCircle, CheckCircle, LayoutDashboard, Clock, Loader2, RefreshCw } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';

// ─── Types ───────────────────────────────────────────────────────────────────

interface PollutionReport {
  id: string;
  full_name: string;
  email: string;
  location_description: string;
  pollution_type: string;
  severity_level: string;
  description: string;
  status: string;
  created_at: string;
}

interface VolunteerRegistration {
  id: string;
  full_name: string;
  email: string;
  skills: string;
  region: string;
  availability: string;
  motivation?: string;
  status: string;
  created_at: string;
}

interface MarineSpecies {
  id: string;
  name: string;
  scientificName: string;
  category: string;
  conservationStatus: string;
  region: string;
  lastUpdated: string;
}

interface Article {
  id: string;
  title: string;
  author: string;
  category: string;
  date: string;
  status: 'Draft' | 'Published' | 'Archived';
  views: number;
}

// ─── Static Mock Data (species & articles remain static) ─────────────────────

const mockSpecies: MarineSpecies[] = [
  { id: 'MS001', name: 'Blue Whale', scientificName: 'Balaenoptera musculus', category: 'Mammal', conservationStatus: 'Endangered', region: 'Global Oceans', lastUpdated: '2026-07-20' },
  { id: 'MS002', name: 'Great White Shark', scientificName: 'Carcharodon carcharias', category: 'Fish', conservationStatus: 'Vulnerable', region: 'Pacific, Atlantic', lastUpdated: '2026-07-18' },
  { id: 'MS003', name: 'Hawksbill Sea Turtle', scientificName: 'Eretmochelys imbricata', category: 'Reptile', conservationStatus: 'Critically Endangered', region: 'Tropical Oceans', lastUpdated: '2026-07-15' },
  { id: 'MS004', name: 'Bottlenose Dolphin', scientificName: 'Tursiops truncatus', category: 'Mammal', conservationStatus: 'Least Concern', region: 'Worldwide', lastUpdated: '2026-07-12' },
  { id: 'MS005', name: 'Clownfish', scientificName: 'Amphiprioninae', category: 'Fish', conservationStatus: 'Least Concern', region: 'Indo-Pacific', lastUpdated: '2026-07-10' },
  { id: 'MS006', name: 'Giant Manta Ray', scientificName: 'Mobula birostris', category: 'Fish', conservationStatus: 'Vulnerable', region: 'Tropical Oceans', lastUpdated: '2026-07-08' },
];

const mockArticles: Article[] = [
  { id: 'AR001', title: 'Rising Ocean Temperatures: A 2026 Report', author: 'Dr. Sarah Kim', category: 'Research', date: '2026-07-24', status: 'Published', views: 4821 },
  { id: 'AR002', title: 'Microplastics Found in Deep Sea Trenches', author: 'James Okafor', category: 'News', date: '2026-07-22', status: 'Published', views: 3102 },
  { id: 'AR003', title: 'Coral Restoration Techniques in 2026', author: 'Aisha Patel', category: 'Conservation', date: '2026-07-20', status: 'Draft', views: 0 },
  { id: 'AR004', title: 'Whale Migration Patterns Shifting North', author: 'Dr. Sarah Kim', category: 'Research', date: '2026-07-18', status: 'Published', views: 2567 },
  { id: 'AR005', title: 'Volunteer Guide: Ocean Cleanup Best Practices', author: 'Carlos Mendez', category: 'Guide', date: '2026-07-15', status: 'Archived', views: 1890 },
  { id: 'AR006', title: 'New Marine Protected Areas Announced', author: 'Emma Larsson', category: 'News', date: '2026-07-12', status: 'Draft', views: 0 },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

const severityColor: Record<string, string> = {
  low: 'bg-emerald-500/15 text-emerald-400',
  moderate: 'bg-yellow-500/15 text-yellow-400',
  high: 'bg-orange-500/15 text-orange-400',
  critical: 'bg-red-500/15 text-red-400',
  Low: 'bg-emerald-500/15 text-emerald-400',
  Medium: 'bg-yellow-500/15 text-yellow-400',
  High: 'bg-orange-500/15 text-orange-400',
  Critical: 'bg-red-500/15 text-red-400',
};

const statusColor: Record<string, string> = {
  Pending: 'bg-yellow-500/15 text-yellow-400',
  Reviewed: 'bg-blue-500/15 text-blue-400',
  Resolved: 'bg-emerald-500/15 text-emerald-400',
  Approved: 'bg-emerald-500/15 text-emerald-400',
  Rejected: 'bg-red-500/15 text-red-400',
  Published: 'bg-emerald-500/15 text-emerald-400',
  Draft: 'bg-zinc-500/15 text-zinc-400',
  Archived: 'bg-purple-500/15 text-purple-400',
  Endangered: 'bg-red-500/15 text-red-400',
  Vulnerable: 'bg-orange-500/15 text-orange-400',
  'Critically Endangered': 'bg-red-600/20 text-red-300',
  'Least Concern': 'bg-emerald-500/15 text-emerald-400',
};

type TabKey = 'reports' | 'species' | 'volunteers' | 'articles';

// ─── Sub-components ───────────────────────────────────────────────────────────

function Badge({ label, colorClass }: { label: string; colorClass: string }) {
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${colorClass}`}>
      {label}
    </span>
  );
}

function BulkBar({
  count,
  onDelete,
  onApprove,
  onReject,
  showApprove,
}: {
  count: number;
  onDelete: () => void;
  onApprove?: () => void;
  onReject?: () => void;
  showApprove?: boolean;
}) {
  if (count === 0) return null;
  return (
    <div className="flex items-center gap-3 px-4 py-2.5 bg-primary/10 border border-primary/30 rounded-xl mb-3">
      <span className="text-sm text-primary font-semibold">{count} selected</span>
      <div className="flex items-center gap-2 ml-auto">
        {showApprove && onApprove && (
          <button onClick={onApprove} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/15 text-emerald-400 hover:bg-emerald-500/25 text-xs font-semibold transition-colors">
            <CheckCircle size={13} /> Approve
          </button>
        )}
        {showApprove && onReject && (
          <button onClick={onReject} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-orange-500/15 text-orange-400 hover:bg-orange-500/25 text-xs font-semibold transition-colors">
            <XCircle size={13} /> Reject
          </button>
        )}
        <button onClick={onDelete} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-500/15 text-red-400 hover:bg-red-500/25 text-xs font-semibold transition-colors">
          <Trash2 size={13} /> Delete
        </button>
      </div>
    </div>
  );
}

// ─── Section: Pollution Reports ───────────────────────────────────────────────

function PollutionReportsSection() {
  const [search, setSearch] = useState('');
  const [filterSeverity, setFilterSeverity] = useState('All');
  const [filterStatus, setFilterStatus] = useState('All');
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [data, setData] = useState<PollutionReport[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const supabase = createClient();
      const { data: rows, error } = await supabase
        .from('pollution_reports')
        .select('*')
        .order('created_at', { ascending: false });
      if (!error && rows) setData(rows);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
    const supabase = createClient();
    const channel = supabase
      .channel('admin_pollution_reports')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'pollution_reports' }, () => fetchData())
      .subscribe();
    return () => { supabase.removeChannel(channel); };
  }, [fetchData]);

  const filtered = data.filter((r) => {
    const matchSearch =
      r.full_name?.toLowerCase().includes(search.toLowerCase()) ||
      r.location_description?.toLowerCase().includes(search.toLowerCase()) ||
      r.pollution_type?.toLowerCase().includes(search.toLowerCase());
    const matchSev = filterSeverity === 'All' || r.severity_level?.toLowerCase() === filterSeverity.toLowerCase();
    const matchStat = filterStatus === 'All' || r.status === filterStatus;
    return matchSearch && matchSev && matchStat;
  });

  const toggleAll = () => {
    if (selected.size === filtered.length) setSelected(new Set());
    else setSelected(new Set(filtered.map((r) => r.id)));
  };

  const toggle = (id: string) => {
    const next = new Set(selected);
    next.has(id) ? next.delete(id) : next.add(id);
    setSelected(next);
  };

  const deleteSelected = async () => {
    const supabase = createClient();
    await supabase.from('pollution_reports').delete().in('id', Array.from(selected));
    setSelected(new Set());
    fetchData();
  };

  const updateStatus = async (id: string, status: string) => {
    const supabase = createClient();
    await supabase.from('pollution_reports').update({ status }).eq('id', id);
    fetchData();
  };

  const deleteOne = async (id: string) => {
    const supabase = createClient();
    await supabase.from('pollution_reports').delete().eq('id', id);
    setSelected((s) => { const n = new Set(s); n.delete(id); return n; });
    fetchData();
  };

  return (
    <div>
      <div className="flex flex-col sm:flex-row gap-3 mb-4">
        <div className="relative flex-1">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by reporter, location, type…" className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-card border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50" suppressHydrationWarning />
        </div>
        <div className="flex gap-2">
          <div className="relative">
            <select value={filterSeverity} onChange={(e) => setFilterSeverity(e.target.value)} className="appearance-none pl-3 pr-8 py-2.5 rounded-xl bg-card border border-border text-sm text-foreground focus:outline-none focus:border-primary/50 cursor-pointer" suppressHydrationWarning>
              {['All', 'Low', 'Moderate', 'High', 'Critical'].map((v) => <option key={v}>{v}</option>)}
            </select>
            <ChevronDown size={13} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
          </div>
          <div className="relative">
            <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} className="appearance-none pl-3 pr-8 py-2.5 rounded-xl bg-card border border-border text-sm text-foreground focus:outline-none focus:border-primary/50 cursor-pointer" suppressHydrationWarning>
              {['All', 'Pending', 'Reviewed', 'Resolved'].map((v) => <option key={v}>{v}</option>)}
            </select>
            <ChevronDown size={13} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
          </div>
          <button onClick={fetchData} className="p-2.5 rounded-xl bg-card border border-border text-muted-foreground hover:text-foreground transition-colors" title="Refresh">
            <RefreshCw size={14} />
          </button>
        </div>
      </div>

      <BulkBar count={selected.size} onDelete={deleteSelected} />

      <div className="overflow-x-auto rounded-xl border border-border">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-card/60">
              <th className="px-4 py-3 text-left w-10">
                <button onClick={toggleAll} className="text-muted-foreground hover:text-foreground transition-colors">
                  {selected.size === filtered.length && filtered.length > 0 ? <CheckSquare size={16} className="text-primary" /> : <Square size={16} />}
                </button>
              </th>
              {['Reporter', 'Location', 'Type', 'Severity', 'Date', 'Status', 'Actions'].map((h) => (
                <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wide whitespace-nowrap">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={8} className="px-4 py-10 text-center"><div className="flex items-center justify-center gap-2 text-muted-foreground"><Loader2 size={16} className="animate-spin" /><span className="text-sm">Loading reports...</span></div></td></tr>
            ) : filtered.length === 0 ? (
              <tr><td colSpan={8} className="px-4 py-10 text-center text-muted-foreground text-sm">No records found</td></tr>
            ) : filtered.map((r) => (
              <tr key={r.id} className={`border-b border-border/50 hover:bg-white/3 transition-colors ${selected.has(r.id) ? 'bg-primary/5' : ''}`}>
                <td className="px-4 py-3">
                  <button onClick={() => toggle(r.id)} className="text-muted-foreground hover:text-foreground transition-colors">
                    {selected.has(r.id) ? <CheckSquare size={16} className="text-primary" /> : <Square size={16} />}
                  </button>
                </td>
                <td className="px-4 py-3 font-medium text-foreground whitespace-nowrap">{r.full_name}</td>
                <td className="px-4 py-3 text-muted-foreground whitespace-nowrap max-w-[160px] truncate">{r.location_description}</td>
                <td className="px-4 py-3 text-muted-foreground whitespace-nowrap">{r.pollution_type}</td>
                <td className="px-4 py-3"><Badge label={r.severity_level} colorClass={severityColor[r.severity_level] ?? 'bg-yellow-500/15 text-yellow-400'} /></td>
                <td className="px-4 py-3 text-muted-foreground whitespace-nowrap">{r.created_at ? new Date(r.created_at).toLocaleDateString() : '—'}</td>
                <td className="px-4 py-3"><Badge label={r.status} colorClass={statusColor[r.status] ?? 'bg-yellow-500/15 text-yellow-400'} /></td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-1">
                    <button onClick={() => updateStatus(r.id, 'Reviewed')} className="p-1.5 rounded-lg hover:bg-blue-500/15 text-muted-foreground hover:text-blue-400 transition-colors" title="Mark Reviewed"><Eye size={14} /></button>
                    <button onClick={() => updateStatus(r.id, 'Resolved')} className="p-1.5 rounded-lg hover:bg-emerald-500/15 text-muted-foreground hover:text-emerald-400 transition-colors" title="Mark Resolved"><CheckCircle size={14} /></button>
                    <button onClick={() => deleteOne(r.id)} className="p-1.5 rounded-lg hover:bg-red-500/15 text-muted-foreground hover:text-red-400 transition-colors" title="Delete"><Trash2 size={14} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-muted-foreground mt-2">{filtered.length} of {data.length} records</p>
    </div>
  );
}

// ─── Section: Marine Species ──────────────────────────────────────────────────

function MarineSpeciesSection() {
  const [search, setSearch] = useState('');
  const [filterCategory, setFilterCategory] = useState('All');
  const [filterStatus, setFilterStatus] = useState('All');
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [data, setData] = useState(mockSpecies);

  const categories = ['All', ...Array.from(new Set(mockSpecies.map((s) => s.category)))];
  const statuses = ['All', 'Least Concern', 'Vulnerable', 'Endangered', 'Critically Endangered'];

  const filtered = data.filter((s) => {
    const matchSearch = s.name.toLowerCase().includes(search.toLowerCase()) || s.scientificName.toLowerCase().includes(search.toLowerCase()) || s.region.toLowerCase().includes(search.toLowerCase());
    const matchCat = filterCategory === 'All' || s.category === filterCategory;
    const matchStat = filterStatus === 'All' || s.conservationStatus === filterStatus;
    return matchSearch && matchCat && matchStat;
  });

  const toggleAll = () => {
    if (selected.size === filtered.length) setSelected(new Set());
    else setSelected(new Set(filtered.map((s) => s.id)));
  };

  const toggle = (id: string) => {
    const next = new Set(selected);
    next.has(id) ? next.delete(id) : next.add(id);
    setSelected(next);
  };

  const deleteSelected = () => {
    setData((prev) => prev.filter((s) => !selected.has(s.id)));
    setSelected(new Set());
  };

  return (
    <div>
      <div className="flex flex-col sm:flex-row gap-3 mb-4">
        <div className="relative flex-1">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by name, scientific name, region…" className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-card border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50" suppressHydrationWarning />
        </div>
        <div className="flex gap-2">
          <div className="relative">
            <select value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)} className="appearance-none pl-3 pr-8 py-2.5 rounded-xl bg-card border border-border text-sm text-foreground focus:outline-none focus:border-primary/50 cursor-pointer" suppressHydrationWarning>
              {categories.map((v) => <option key={v}>{v}</option>)}
            </select>
            <ChevronDown size={13} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
          </div>
          <div className="relative">
            <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} className="appearance-none pl-3 pr-8 py-2.5 rounded-xl bg-card border border-border text-sm text-foreground focus:outline-none focus:border-primary/50 cursor-pointer" suppressHydrationWarning>
              {statuses.map((v) => <option key={v}>{v}</option>)}
            </select>
            <ChevronDown size={13} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
          </div>
        </div>
      </div>

      <BulkBar count={selected.size} onDelete={deleteSelected} />

      <div className="overflow-x-auto rounded-xl border border-border">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-card/60">
              <th className="px-4 py-3 text-left w-10">
                <button onClick={toggleAll} className="text-muted-foreground hover:text-foreground transition-colors">
                  {selected.size === filtered.length && filtered.length > 0 ? <CheckSquare size={16} className="text-primary" /> : <Square size={16} />}
                </button>
              </th>
              {['ID', 'Common Name', 'Scientific Name', 'Category', 'Conservation Status', 'Region', 'Last Updated', 'Actions'].map((h) => (
                <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wide whitespace-nowrap">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr><td colSpan={9} className="px-4 py-10 text-center text-muted-foreground text-sm">No records found</td></tr>
            ) : filtered.map((s) => (
              <tr key={s.id} className={`border-b border-border/50 hover:bg-white/3 transition-colors ${selected.has(s.id) ? 'bg-primary/5' : ''}`}>
                <td className="px-4 py-3">
                  <button onClick={() => toggle(s.id)} className="text-muted-foreground hover:text-foreground transition-colors">
                    {selected.has(s.id) ? <CheckSquare size={16} className="text-primary" /> : <Square size={16} />}
                  </button>
                </td>
                <td className="px-4 py-3 font-mono text-xs text-muted-foreground">{s.id}</td>
                <td className="px-4 py-3 font-medium text-foreground whitespace-nowrap">{s.name}</td>
                <td className="px-4 py-3 text-muted-foreground italic whitespace-nowrap">{s.scientificName}</td>
                <td className="px-4 py-3 text-muted-foreground">{s.category}</td>
                <td className="px-4 py-3"><Badge label={s.conservationStatus} colorClass={statusColor[s.conservationStatus] ?? 'bg-zinc-500/15 text-zinc-400'} /></td>
                <td className="px-4 py-3 text-muted-foreground whitespace-nowrap">{s.region}</td>
                <td className="px-4 py-3 text-muted-foreground whitespace-nowrap">{s.lastUpdated}</td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-1">
                    <button className="p-1.5 rounded-lg hover:bg-white/8 text-muted-foreground hover:text-foreground transition-colors" title="View"><Eye size={14} /></button>
                    <button className="p-1.5 rounded-lg hover:bg-white/8 text-muted-foreground hover:text-foreground transition-colors" title="Edit"><Edit2 size={14} /></button>
                    <button onClick={() => { setData((p) => p.filter((x) => x.id !== s.id)); setSelected((sel) => { const n = new Set(sel); n.delete(s.id); return n; }); }} className="p-1.5 rounded-lg hover:bg-red-500/15 text-muted-foreground hover:text-red-400 transition-colors" title="Delete"><Trash2 size={14} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-muted-foreground mt-2">{filtered.length} of {data.length} records</p>
    </div>
  );
}

// ─── Section: Volunteer Registrations ────────────────────────────────────────

function VolunteersSection() {
  const [search, setSearch] = useState('');
  const [filterRegion, setFilterRegion] = useState('All');
  const [filterStatus, setFilterStatus] = useState('All');
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [data, setData] = useState<VolunteerRegistration[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const supabase = createClient();
      const { data: rows, error } = await supabase
        .from('volunteer_registrations')
        .select('*')
        .order('created_at', { ascending: false });
      if (!error && rows) setData(rows);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
    const supabase = createClient();
    const channel = supabase
      .channel('admin_volunteers')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'volunteer_registrations' }, () => fetchData())
      .subscribe();
    return () => { supabase.removeChannel(channel); };
  }, [fetchData]);

  const regions = ['All', ...Array.from(new Set(data.map((v) => v.region)))];

  const filtered = data.filter((v) => {
    const matchSearch =
      v.full_name?.toLowerCase().includes(search.toLowerCase()) ||
      v.email?.toLowerCase().includes(search.toLowerCase()) ||
      v.skills?.toLowerCase().includes(search.toLowerCase());
    const matchReg = filterRegion === 'All' || v.region === filterRegion;
    const matchStat = filterStatus === 'All' || v.status === filterStatus;
    return matchSearch && matchReg && matchStat;
  });

  const toggleAll = () => {
    if (selected.size === filtered.length) setSelected(new Set());
    else setSelected(new Set(filtered.map((v) => v.id)));
  };

  const toggle = (id: string) => {
    const next = new Set(selected);
    next.has(id) ? next.delete(id) : next.add(id);
    setSelected(next);
  };

  const deleteSelected = async () => {
    const supabase = createClient();
    await supabase.from('volunteer_registrations').delete().in('id', Array.from(selected));
    setSelected(new Set());
    fetchData();
  };

  const updateStatus = async (id: string, status: string) => {
    const supabase = createClient();
    await supabase.from('volunteer_registrations').update({ status }).eq('id', id);
    fetchData();
  };

  const deleteOne = async (id: string) => {
    const supabase = createClient();
    await supabase.from('volunteer_registrations').delete().eq('id', id);
    setSelected((s) => { const n = new Set(s); n.delete(id); return n; });
    fetchData();
  };

  const bulkApprove = async () => {
    const supabase = createClient();
    await supabase.from('volunteer_registrations').update({ status: 'Approved' }).in('id', Array.from(selected));
    setSelected(new Set());
    fetchData();
  };

  const bulkReject = async () => {
    const supabase = createClient();
    await supabase.from('volunteer_registrations').update({ status: 'Rejected' }).in('id', Array.from(selected));
    setSelected(new Set());
    fetchData();
  };

  return (
    <div>
      <div className="flex flex-col sm:flex-row gap-3 mb-4">
        <div className="relative flex-1">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by name, email, skills…" className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-card border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50" suppressHydrationWarning />
        </div>
        <div className="flex gap-2">
          <div className="relative">
            <select value={filterRegion} onChange={(e) => setFilterRegion(e.target.value)} className="appearance-none pl-3 pr-8 py-2.5 rounded-xl bg-card border border-border text-sm text-foreground focus:outline-none focus:border-primary/50 cursor-pointer" suppressHydrationWarning>
              {regions.map((v) => <option key={v}>{v}</option>)}
            </select>
            <ChevronDown size={13} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
          </div>
          <div className="relative">
            <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} className="appearance-none pl-3 pr-8 py-2.5 rounded-xl bg-card border border-border text-sm text-foreground focus:outline-none focus:border-primary/50 cursor-pointer" suppressHydrationWarning>
              {['All', 'Pending', 'Approved', 'Rejected'].map((v) => <option key={v}>{v}</option>)}
            </select>
            <ChevronDown size={13} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
          </div>
          <button onClick={fetchData} className="p-2.5 rounded-xl bg-card border border-border text-muted-foreground hover:text-foreground transition-colors" title="Refresh">
            <RefreshCw size={14} />
          </button>
        </div>
      </div>

      <BulkBar count={selected.size} onDelete={deleteSelected} onApprove={bulkApprove} onReject={bulkReject} showApprove />

      <div className="overflow-x-auto rounded-xl border border-border">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-card/60">
              <th className="px-4 py-3 text-left w-10">
                <button onClick={toggleAll} className="text-muted-foreground hover:text-foreground transition-colors">
                  {selected.size === filtered.length && filtered.length > 0 ? <CheckSquare size={16} className="text-primary" /> : <Square size={16} />}
                </button>
              </th>
              {['Name', 'Email', 'Skills', 'Region', 'Availability', 'Date', 'Status', 'Actions'].map((h) => (
                <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wide whitespace-nowrap">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={9} className="px-4 py-10 text-center"><div className="flex items-center justify-center gap-2 text-muted-foreground"><Loader2 size={16} className="animate-spin" /><span className="text-sm">Loading volunteers...</span></div></td></tr>
            ) : filtered.length === 0 ? (
              <tr><td colSpan={9} className="px-4 py-10 text-center text-muted-foreground text-sm">No records found</td></tr>
            ) : filtered.map((v) => (
              <tr key={v.id} className={`border-b border-border/50 hover:bg-white/3 transition-colors ${selected.has(v.id) ? 'bg-primary/5' : ''}`}>
                <td className="px-4 py-3">
                  <button onClick={() => toggle(v.id)} className="text-muted-foreground hover:text-foreground transition-colors">
                    {selected.has(v.id) ? <CheckSquare size={16} className="text-primary" /> : <Square size={16} />}
                  </button>
                </td>
                <td className="px-4 py-3 font-medium text-foreground whitespace-nowrap">{v.full_name}</td>
                <td className="px-4 py-3 text-muted-foreground">{v.email}</td>
                <td className="px-4 py-3 text-muted-foreground">{v.skills}</td>
                <td className="px-4 py-3 text-muted-foreground whitespace-nowrap">{v.region}</td>
                <td className="px-4 py-3 text-muted-foreground whitespace-nowrap">{v.availability}</td>
                <td className="px-4 py-3 text-muted-foreground whitespace-nowrap">{v.created_at ? new Date(v.created_at).toLocaleDateString() : '—'}</td>
                <td className="px-4 py-3"><Badge label={v.status} colorClass={statusColor[v.status] ?? 'bg-yellow-500/15 text-yellow-400'} /></td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-1">
                    <button onClick={() => updateStatus(v.id, 'Approved')} className="p-1.5 rounded-lg hover:bg-emerald-500/15 text-muted-foreground hover:text-emerald-400 transition-colors" title="Approve"><CheckCircle size={14} /></button>
                    <button onClick={() => updateStatus(v.id, 'Rejected')} className="p-1.5 rounded-lg hover:bg-orange-500/15 text-muted-foreground hover:text-orange-400 transition-colors" title="Reject"><XCircle size={14} /></button>
                    <button onClick={() => deleteOne(v.id)} className="p-1.5 rounded-lg hover:bg-red-500/15 text-muted-foreground hover:text-red-400 transition-colors" title="Delete"><Trash2 size={14} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-muted-foreground mt-2">{filtered.length} of {data.length} records</p>
    </div>
  );
}

// ─── Section: Articles ────────────────────────────────────────────────────────

function ArticlesSection() {
  const [search, setSearch] = useState('');
  const [filterCategory, setFilterCategory] = useState('All');
  const [filterStatus, setFilterStatus] = useState('All');
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [data, setData] = useState(mockArticles);

  const categories = ['All', ...Array.from(new Set(mockArticles.map((a) => a.category)))];

  const filtered = data.filter((a) => {
    const matchSearch = a.title.toLowerCase().includes(search.toLowerCase()) || a.author.toLowerCase().includes(search.toLowerCase());
    const matchCat = filterCategory === 'All' || a.category === filterCategory;
    const matchStat = filterStatus === 'All' || a.status === filterStatus;
    return matchSearch && matchCat && matchStat;
  });

  const toggleAll = () => {
    if (selected.size === filtered.length) setSelected(new Set());
    else setSelected(new Set(filtered.map((a) => a.id)));
  };

  const toggle = (id: string) => {
    const next = new Set(selected);
    next.has(id) ? next.delete(id) : next.add(id);
    setSelected(next);
  };

  const deleteSelected = () => {
    setData((prev) => prev.filter((a) => !selected.has(a.id)));
    setSelected(new Set());
  };

  const bulkPublish = () => {
    setData((prev) => prev.map((a) => selected.has(a.id) ? { ...a, status: 'Published' as const } : a));
    setSelected(new Set());
  };

  const bulkArchive = () => {
    setData((prev) => prev.map((a) => selected.has(a.id) ? { ...a, status: 'Archived' as const } : a));
    setSelected(new Set());
  };

  return (
    <div>
      <div className="flex flex-col sm:flex-row gap-3 mb-4">
        <div className="relative flex-1">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by title or author…" className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-card border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50" suppressHydrationWarning />
        </div>
        <div className="flex gap-2">
          <div className="relative">
            <select value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)} className="appearance-none pl-3 pr-8 py-2.5 rounded-xl bg-card border border-border text-sm text-foreground focus:outline-none focus:border-primary/50 cursor-pointer" suppressHydrationWarning>
              {categories.map((v) => <option key={v}>{v}</option>)}
            </select>
            <ChevronDown size={13} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
          </div>
          <div className="relative">
            <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} className="appearance-none pl-3 pr-8 py-2.5 rounded-xl bg-card border border-border text-sm text-foreground focus:outline-none focus:border-primary/50 cursor-pointer" suppressHydrationWarning>
              {['All', 'Draft', 'Published', 'Archived'].map((v) => <option key={v}>{v}</option>)}
            </select>
            <ChevronDown size={13} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
          </div>
        </div>
      </div>

      <BulkBar count={selected.size} onDelete={deleteSelected} onApprove={bulkPublish} onReject={bulkArchive} showApprove />

      <div className="overflow-x-auto rounded-xl border border-border">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-card/60">
              <th className="px-4 py-3 text-left w-10">
                <button onClick={toggleAll} className="text-muted-foreground hover:text-foreground transition-colors">
                  {selected.size === filtered.length && filtered.length > 0 ? <CheckSquare size={16} className="text-primary" /> : <Square size={16} />}
                </button>
              </th>
              {['ID', 'Title', 'Author', 'Category', 'Date', 'Views', 'Status', 'Actions'].map((h) => (
                <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wide whitespace-nowrap">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr><td colSpan={9} className="px-4 py-10 text-center text-muted-foreground text-sm">No records found</td></tr>
            ) : filtered.map((a) => (
              <tr key={a.id} className={`border-b border-border/50 hover:bg-white/3 transition-colors ${selected.has(a.id) ? 'bg-primary/5' : ''}`}>
                <td className="px-4 py-3">
                  <button onClick={() => toggle(a.id)} className="text-muted-foreground hover:text-foreground transition-colors">
                    {selected.has(a.id) ? <CheckSquare size={16} className="text-primary" /> : <Square size={16} />}
                  </button>
                </td>
                <td className="px-4 py-3 font-mono text-xs text-muted-foreground">{a.id}</td>
                <td className="px-4 py-3 font-medium text-foreground max-w-xs truncate">{a.title}</td>
                <td className="px-4 py-3 text-muted-foreground whitespace-nowrap">{a.author}</td>
                <td className="px-4 py-3 text-muted-foreground">{a.category}</td>
                <td className="px-4 py-3 text-muted-foreground whitespace-nowrap">{a.date}</td>
                <td className="px-4 py-3 text-muted-foreground">{a.views.toLocaleString()}</td>
                <td className="px-4 py-3"><Badge label={a.status} colorClass={statusColor[a.status]} /></td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-1">
                    <button className="p-1.5 rounded-lg hover:bg-white/8 text-muted-foreground hover:text-foreground transition-colors" title="View"><Eye size={14} /></button>
                    <button className="p-1.5 rounded-lg hover:bg-white/8 text-muted-foreground hover:text-foreground transition-colors" title="Edit"><Edit2 size={14} /></button>
                    <button onClick={() => { setData((p) => p.filter((x) => x.id !== a.id)); setSelected((s) => { const n = new Set(s); n.delete(a.id); return n; }); }} className="p-1.5 rounded-lg hover:bg-red-500/15 text-muted-foreground hover:text-red-400 transition-colors" title="Delete"><Trash2 size={14} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-muted-foreground mt-2">{filtered.length} of {data.length} records</p>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState<TabKey>('reports');
  const [reportCount, setReportCount] = useState(0);
  const [volunteerCount, setVolunteerCount] = useState(0);
  const [pendingReports, setPendingReports] = useState(0);
  const [pendingVolunteers, setPendingVolunteers] = useState(0);

  useEffect(() => {
    const fetchCounts = async () => {
      const supabase = createClient();
      const [rCountRes, vCountRes, rPendingRes, vPendingRes] = await Promise.all([
        supabase.from('pollution_reports').select('*', { count: 'exact', head: true }),
        supabase.from('volunteer_registrations').select('*', { count: 'exact', head: true }),
        supabase.from('pollution_reports').select('*', { count: 'exact', head: true }).eq('status', 'Pending'),
        supabase.from('volunteer_registrations').select('*', { count: 'exact', head: true }).eq('status', 'Pending'),
      ]);
      setReportCount(rCountRes.count ?? 0);
      setVolunteerCount(vCountRes.count ?? 0);
      setPendingReports(rPendingRes.count ?? 0);
      setPendingVolunteers(vPendingRes.count ?? 0);
    };
    fetchCounts();

    const supabase = createClient();
    const channel = supabase
      .channel('admin_counts')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'pollution_reports' }, fetchCounts)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'volunteer_registrations' }, fetchCounts)
      .subscribe();
    return () => { supabase.removeChannel(channel); };
  }, []);

  const tabs: { key: TabKey; label: string; icon: React.ReactNode; count: number }[] = [
    { key: 'reports', label: 'Pollution Reports', icon: <AlertTriangle size={16} />, count: reportCount },
    { key: 'species', label: 'Marine Species', icon: <Fish size={16} />, count: mockSpecies.length },
    { key: 'volunteers', label: 'Volunteers', icon: <Users size={16} />, count: volunteerCount },
    { key: 'articles', label: 'Articles', icon: <FileText size={16} />, count: mockArticles.length },
  ];

  const stats = [
    { label: 'Total Reports', value: reportCount, icon: <AlertTriangle size={18} />, sub: `${pendingReports} pending`, color: 'text-orange-400' },
    { label: 'Marine Species', value: mockSpecies.length, icon: <Fish size={18} />, sub: `${mockSpecies.filter((s) => s.conservationStatus !== 'Least Concern').length} at risk`, color: 'text-cyan-400' },
    { label: 'Volunteers', value: volunteerCount, icon: <Users size={18} />, sub: `${pendingVolunteers} awaiting review`, color: 'text-violet-400' },
    { label: 'Articles', value: mockArticles.length, icon: <FileText size={18} />, sub: `${mockArticles.filter((a) => a.status === 'Published').length} published`, color: 'text-emerald-400' },
  ];

  const sectionMap: Record<TabKey, React.ReactNode> = {
    reports: <PollutionReportsSection />,
    species: <MarineSpeciesSection />,
    volunteers: <VolunteersSection />,
    articles: <ArticlesSection />,
  };

  return (
    <main className="min-h-screen bg-background">
      <Header />
      <div className="pt-20 lg:pt-24 pb-16">
        <div className="max-w-screen-2xl mx-auto px-6 lg:px-10">

          {/* Page Header */}
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2.5 rounded-xl bg-primary/15">
              <LayoutDashboard size={22} className="text-primary" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground" style={{ fontFamily: 'var(--font-display, inherit)' }}>Control Panel</h1>
              <p className="text-sm text-muted-foreground">Manage ocean data, volunteers, and published content</p>
            </div>
          </div>

          {/* Stats Row */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {stats.map((s) => (
              <div key={s.label} className="bg-card border border-border rounded-2xl p-5 flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">{s.label}</span>
                  <span className={s.color}>{s.icon}</span>
                </div>
                <div>
                  <p className="text-3xl font-bold text-foreground">{s.value}</p>
                  <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1"><Clock size={11} />{s.sub}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Tab Navigation */}
          <div className="flex items-center gap-1 mb-6 bg-card border border-border rounded-2xl p-1.5 w-fit">
            {tabs.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 whitespace-nowrap ${
                  activeTab === tab.key
                    ? 'bg-primary text-primary-foreground shadow-sm'
                    : 'text-muted-foreground hover:text-foreground hover:bg-white/5'
                }`}
              >
                {tab.icon}
                <span className="hidden sm:inline">{tab.label}</span>
                <span className={`text-xs px-1.5 py-0.5 rounded-full ${activeTab === tab.key ? 'bg-white/20' : 'bg-white/8'}`}>{tab.count}</span>
              </button>
            ))}
          </div>

          {/* Section Content */}
          <div className="bg-card border border-border rounded-2xl p-6">
            <div className="flex items-center gap-2 mb-6">
              <span className={activeTab === 'reports' ? 'text-orange-400' : activeTab === 'species' ? 'text-cyan-400' : activeTab === 'volunteers' ? 'text-violet-400' : 'text-emerald-400'}>
                {tabs.find((t) => t.key === activeTab)?.icon}
              </span>
              <h2 className="text-base font-bold text-foreground">{tabs.find((t) => t.key === activeTab)?.label}</h2>
              <span className="ml-auto flex items-center gap-1 text-xs text-muted-foreground">
                <Filter size={12} /> Filters active
              </span>
            </div>
            {sectionMap[activeTab]}
          </div>

        </div>
      </div>
      <Footer />
    </main>
  );
}
