'use client';
import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { AlertTriangle, CheckCircle, Loader2, Upload, X, MapPin } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';

interface ReportFormData {
  fullName: string;
  email: string;
  locationDescription: string;
  gpsCoordinates?: string;
  pollutionType: string;
  severityLevel: string;
  description: string;
}

const POLLUTION_TYPES = [
  'Plastic Waste & Debris',
  'Oil Spill',
  'Ghost Nets / Fishing Gear',
  'Chemical / Industrial Discharge',
  'Sewage & Wastewater',
  'Microplastics',
  'Noise Pollution',
  'Thermal Pollution',
  'Agricultural Runoff',
  'Other',
];

const SEVERITY_LEVELS = [
  { value: 'low', label: 'Low — Minor visible pollution' },
  { value: 'moderate', label: 'Moderate — Noticeable impact on wildlife' },
  { value: 'high', label: 'High — Significant area affected' },
  { value: 'critical', label: 'Critical — Immediate intervention needed' },
];

const PAGE_STATS = [
  { value: '94,300+', label: 'REPORTS FILED' },
  { value: '< 4hrs', label: 'AVG RESPONSE TIME' },
  { value: '73%', label: 'CLEANUP SUCCESS RATE' },
];

export default function ReportPollutionForm() {
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [uploadedFile, setUploadedFile] = useState<string | null>(null);
  const [liveDot, setLiveDot] = useState(true);
  const [recentReports, setRecentReports] = useState<any[]>([]);
  const [loadingReports, setLoadingReports] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => setLiveDot((v) => !v), 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const fetchRecentReports = async () => {
      try {
        const supabase = createClient();
        const { data, error } = await supabase
          .from('pollution_reports')
          .select('id, full_name, location_description, pollution_type, severity_level, status, created_at')
          .order('created_at', { ascending: false })
          .limit(5);
        if (!error && data) {
          setRecentReports(data);
        }
      } catch {
        // silently fail — live feed is non-critical
      } finally {
        setLoadingReports(false);
      }
    };
    fetchRecentReports();

    const supabase = createClient();
    const channel = supabase
      .channel('pollution_reports_feed')
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'pollution_reports' }, (payload) => {
        setRecentReports((prev) => [payload.new, ...prev].slice(0, 5));
      })
      .subscribe();

    return () => { supabase.removeChannel(channel); };
  }, []);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ReportFormData>();

  const onSubmit = async (data: ReportFormData) => {
    setSubmitError(null);
    try {
      const supabase = createClient();
      const { error } = await supabase.from('pollution_reports').insert({
        full_name: data.fullName,
        email: data.email,
        location_description: data.locationDescription,
        gps_coordinates: data.gpsCoordinates || null,
        pollution_type: data.pollutionType,
        severity_level: data.severityLevel,
        description: data.description,
        status: 'Pending',
      });
      if (error) {
        setSubmitError('Failed to submit report. Please try again.');
        return;
      }
      setSubmitted(true);
    } catch {
      setSubmitError('An unexpected error occurred. Please try again.');
    }
  };

  const handleReset = () => {
    setSubmitted(false);
    setSubmitError(null);
    setUploadedFile(null);
    reset();
  };

  const getSeverityColor = (level: string) => {
    const map: Record<string, string> = {
      critical: 'bg-red-500/20 text-red-400 border-red-500/40',
      high: 'bg-orange-500/20 text-orange-400 border-orange-500/40',
      moderate: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/40',
      low: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40',
    };
    return map[level?.toLowerCase()] ?? 'bg-yellow-500/20 text-yellow-400 border-yellow-500/40';
  };

  const getTimeAgo = (dateStr: string) => {
    const diff = Date.now() - new Date(dateStr).getTime();
    const mins = Math.floor(diff / 60000);
    if (mins < 60) return `${mins}m ago`;
    const hrs = Math.floor(mins / 60);
    if (hrs < 24) return `${hrs}h ago`;
    return `${Math.floor(hrs / 24)}d ago`;
  };

  return (
    <div className="max-w-screen-2xl mx-auto px-6 lg:px-10 py-10 lg:py-16">
      {/* Page Header */}
      <div className="max-w-2xl mb-8">
        <span className="text-xs font-700 tracking-widest uppercase text-primary block mb-3" style={{ fontWeight: 700 }}>
          Citizen Science
        </span>
        <h1 className="text-4xl lg:text-5xl font-800 text-foreground mb-4" style={{ fontWeight: 800 }}>
          Report Ocean <span className="text-gradient-cyan">Pollution</span>
        </h1>
        <p className="text-muted-foreground text-lg leading-relaxed">
          Your observation matters. Every report helps direct conservation resources where they are needed most.
        </p>
      </div>

      {/* Top Stats Bar */}
      <div className="flex flex-wrap gap-8 mb-10 pb-8 border-b border-border">
        {PAGE_STATS.map((stat) => (
          <div key={stat.label}>
            <div className="text-2xl lg:text-3xl font-800 text-foreground tabular-nums" style={{ fontWeight: 800 }}>
              {stat.value}
            </div>
            <div className="text-xs font-700 tracking-widest text-muted-foreground mt-0.5" style={{ fontWeight: 700 }}>
              {stat.label}
            </div>
          </div>
        ))}
      </div>

      {/* Two-column layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* LEFT — Form */}
        <div>
          {submitted ? (
            <div className="glass-card rounded-3xl p-12 text-center border border-green-400/20">
              <div className="w-20 h-20 rounded-full bg-green-400/10 flex items-center justify-center mx-auto mb-6">
                <CheckCircle size={40} className="text-green-400" />
              </div>
              <h2 className="text-2xl font-800 text-foreground mb-3" style={{ fontWeight: 800 }}>
                Report Submitted Successfully
              </h2>
              <p className="text-muted-foreground mb-8 leading-relaxed max-w-md mx-auto">
                Thank you for your contribution. Our conservation team will review your report within 24 hours.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <button onClick={handleReset} className="btn-primary px-8 py-3 rounded-full text-sm font-700" style={{ fontWeight: 700 }}>
                  Submit Another Report
                </button>
                <button onClick={handleReset} className="btn-ghost px-8 py-3 rounded-full text-sm font-600" style={{ fontWeight: 600 }}>
                  Back to Home
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} noValidate>
              <div className="glass-card rounded-3xl p-8 border border-border">
                <h2 className="text-xl font-800 text-foreground mb-1" style={{ fontWeight: 800 }}>
                  Submit Pollution Report
                </h2>
                <p className="text-xs text-muted-foreground mb-7">
                  All fields marked with <span className="text-primary">*</span> are required. Your information is kept private and used only for conservation response.
                </p>

                {submitError && (
                  <div className="mb-5 p-4 rounded-2xl bg-red-500/10 border border-red-400/30 flex items-center gap-3">
                    <AlertTriangle size={16} className="text-red-400 flex-shrink-0" />
                    <p className="text-red-400 text-sm">{submitError}</p>
                  </div>
                )}

                {/* Name + Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
                  <div>
                    <label className="block text-xs font-700 tracking-widest uppercase text-muted-foreground mb-2" style={{ fontWeight: 700 }}>
                      Full Name <span className="text-primary">*</span>
                    </label>
                    <input
                      type="text"
                      placeholder="Marcus Reynolds"
                      {...register('fullName', { required: 'Full name is required' })}
                      suppressHydrationWarning
                      className={`w-full px-5 py-3 rounded-full bg-input border text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-1 transition-all ${errors.fullName ? 'border-red-400/60 focus:border-red-400 focus:ring-red-400/30' : 'border-border focus:border-primary/50 focus:ring-primary/30'}`}
                    />
                    {errors.fullName && <p className="text-red-400 text-xs mt-1.5 flex items-center gap-1"><AlertTriangle size={11} />{errors.fullName.message}</p>}
                  </div>
                  <div>
                    <label className="block text-xs font-700 tracking-widest uppercase text-muted-foreground mb-2" style={{ fontWeight: 700 }}>
                      Email Address <span className="text-primary">*</span>
                    </label>
                    <input
                      type="email"
                      placeholder="you@example.com"
                      {...register('email', { required: 'Email is required', pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Enter a valid email' } })}
                      suppressHydrationWarning
                      className={`w-full px-5 py-3 rounded-full bg-input border text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-1 transition-all ${errors.email ? 'border-red-400/60 focus:border-red-400 focus:ring-red-400/30' : 'border-border focus:border-primary/50 focus:ring-primary/30'}`}
                    />
                    {errors.email && <p className="text-red-400 text-xs mt-1.5 flex items-center gap-1"><AlertTriangle size={11} />{errors.email.message}</p>}
                  </div>
                </div>

                {/* Location */}
                <div className="mb-5">
                  <label className="block text-xs font-700 tracking-widest uppercase text-muted-foreground mb-2" style={{ fontWeight: 700 }}>
                    Location Description <span className="text-primary">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Great Barrier Reef, Queensland, Australia"
                    {...register('locationDescription', { required: 'Location is required' })}
                    suppressHydrationWarning
                    className={`w-full px-5 py-3 rounded-full bg-input border text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-1 transition-all ${errors.locationDescription ? 'border-red-400/60 focus:border-red-400 focus:ring-red-400/30' : 'border-border focus:border-primary/50 focus:ring-primary/30'}`}
                  />
                  {errors.locationDescription && <p className="text-red-400 text-xs mt-1.5 flex items-center gap-1"><AlertTriangle size={11} />{errors.locationDescription.message}</p>}
                </div>

                {/* GPS */}
                <div className="mb-5">
                  <label className="block text-xs font-700 tracking-widest uppercase text-muted-foreground mb-2" style={{ fontWeight: 700 }}>
                    GPS Coordinates <span className="text-muted-foreground normal-case tracking-normal font-400">(Optional)</span>
                  </label>
                  <div className="relative">
                    <MapPin size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
                    <input
                      type="text"
                      placeholder="e.g. -18.2871, 147.6992"
                      {...register('gpsCoordinates')}
                      suppressHydrationWarning
                      className="w-full pl-10 pr-5 py-3 rounded-full bg-input border border-border text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/30 transition-all"
                    />
                  </div>
                </div>

                {/* Pollution Type + Severity */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
                  <div>
                    <label className="block text-xs font-700 tracking-widest uppercase text-muted-foreground mb-2" style={{ fontWeight: 700 }}>
                      Pollution Type <span className="text-primary">*</span>
                    </label>
                    <select
                      {...register('pollutionType', { required: 'Please select a type' })}
                      defaultValue=""
                      suppressHydrationWarning
                      className={`w-full px-5 py-3 rounded-full bg-input border text-foreground text-sm focus:outline-none focus:ring-1 transition-all appearance-none cursor-pointer ${errors.pollutionType ? 'border-red-400/60 focus:border-red-400 focus:ring-red-400/30' : 'border-border focus:border-primary/50 focus:ring-primary/30'}`}
                    >
                      <option value="" disabled className="bg-card text-muted-foreground">Select type...</option>
                      {POLLUTION_TYPES.map((type) => (
                        <option key={`ptype-${type}`} value={type} className="bg-card text-foreground">{type}</option>
                      ))}
                    </select>
                    {errors.pollutionType && <p className="text-red-400 text-xs mt-1.5 flex items-center gap-1"><AlertTriangle size={11} />{errors.pollutionType.message}</p>}
                  </div>
                  <div>
                    <label className="block text-xs font-700 tracking-widest uppercase text-muted-foreground mb-2" style={{ fontWeight: 700 }}>
                      Severity Level <span className="text-primary">*</span>
                    </label>
                    <select
                      {...register('severityLevel', { required: 'Please select severity' })}
                      defaultValue=""
                      suppressHydrationWarning
                      className={`w-full px-5 py-3 rounded-full bg-input border text-foreground text-sm focus:outline-none focus:ring-1 transition-all appearance-none cursor-pointer ${errors.severityLevel ? 'border-red-400/60 focus:border-red-400 focus:ring-red-400/30' : 'border-border focus:border-primary/50 focus:ring-primary/30'}`}
                    >
                      <option value="" disabled className="bg-card text-muted-foreground">Select severity...</option>
                      {SEVERITY_LEVELS.map((level) => (
                        <option key={`severity-${level.value}`} value={level.value} className="bg-card text-foreground">{level.label}</option>
                      ))}
                    </select>
                    {errors.severityLevel && <p className="text-red-400 text-xs mt-1.5 flex items-center gap-1"><AlertTriangle size={11} />{errors.severityLevel.message}</p>}
                  </div>
                </div>

                {/* Description */}
                <div className="mb-5">
                  <label className="block text-xs font-700 tracking-widest uppercase text-muted-foreground mb-2" style={{ fontWeight: 700 }}>
                    Description <span className="text-primary">*</span>
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Describe what you observed — size of affected area, types of wildlife impacted, estimated quantity of pollutants, and any other relevant details..."
                    {...register('description', { required: 'Description is required', minLength: { value: 30, message: 'Please provide at least 30 characters' } })}
                    suppressHydrationWarning
                    className={`w-full px-5 py-4 rounded-2xl bg-input border text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-1 transition-all resize-none ${errors.description ? 'border-red-400/60 focus:border-red-400 focus:ring-red-400/30' : 'border-border focus:border-primary/50 focus:ring-primary/30'}`}
                  />
                  {errors.description && <p className="text-red-400 text-xs mt-1.5 flex items-center gap-1"><AlertTriangle size={11} />{errors.description.message}</p>}
                </div>

                {/* Photo Upload */}
                <div className="mb-7">
                  <label className="block text-xs font-700 tracking-widest uppercase text-muted-foreground mb-2" style={{ fontWeight: 700 }}>
                    Photo Evidence <span className="text-muted-foreground normal-case tracking-normal font-400">(Optional)</span>
                  </label>
                  {uploadedFile ? (
                    <div className="flex items-center gap-3 p-4 rounded-2xl bg-input border border-border">
                      <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Upload size={15} className="text-primary" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-600 text-foreground truncate" style={{ fontWeight: 600 }}>{uploadedFile}</div>
                        <div className="text-xs text-muted-foreground">Ready to upload</div>
                      </div>
                      <button type="button" onClick={() => setUploadedFile(null)} className="p-1.5 rounded-lg hover:bg-white/5 text-muted-foreground hover:text-foreground transition-colors" aria-label="Remove file">
                        <X size={14} />
                      </button>
                    </div>
                  ) : (
                    <label className="flex flex-col items-center justify-center gap-2 p-7 rounded-2xl border-2 border-dashed border-border hover:border-primary/40 bg-input cursor-pointer transition-all group">
                      <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                        <Upload size={18} className="text-primary" />
                      </div>
                      <div className="text-center">
                        <div className="text-sm font-600 text-foreground mb-0.5" style={{ fontWeight: 600 }}>Click to upload photo</div>
                        <div className="text-xs text-muted-foreground">JPG, PNG, WEBP up to 10MB</div>
                      </div>
                      <input type="file" accept="image/jpeg,image/png,image/webp" className="sr-only" onChange={(e) => { if (e.target.files?.[0]) setUploadedFile(e.target.files[0].name); }} />
                    </label>
                  )}
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  suppressHydrationWarning
                  className="btn-primary w-full flex items-center justify-center gap-3 py-4 rounded-full text-base font-700 disabled:opacity-60 disabled:cursor-not-allowed"
                  style={{ fontWeight: 700 }}
                >
                  {isSubmitting ? (
                    <><Loader2 size={18} className="animate-spin" />Submitting Report...</>
                  ) : (
                    <><AlertTriangle size={18} />Submit Pollution Report</>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>

        {/* RIGHT — Recent Reports Feed */}
        <div className="flex flex-col gap-5">
          <div className="glass-card rounded-3xl p-7 border border-border flex-1">
            {/* Feed Header */}
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-800 text-foreground" style={{ fontWeight: 800 }}>Recent Reports</h3>
              <div className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full bg-green-400 transition-opacity duration-500 ${liveDot ? 'opacity-100' : 'opacity-30'}`} />
                <span className="text-xs text-muted-foreground font-600" style={{ fontWeight: 600 }}>Live Feed</span>
              </div>
            </div>

            {/* Report Items */}
            <div className="flex flex-col divide-y divide-border">
              {loadingReports ? (
                <div className="py-8 flex items-center justify-center gap-2 text-muted-foreground">
                  <Loader2 size={16} className="animate-spin" />
                  <span className="text-sm">Loading reports...</span>
                </div>
              ) : recentReports.length === 0 ? (
                <div className="py-8 text-center text-muted-foreground text-sm">
                  No reports yet. Be the first to submit one!
                </div>
              ) : (
                recentReports.map((report) => (
                  <div key={report.id} className="py-4 first:pt-0 last:pb-0">
                    <div className="flex items-start justify-between gap-3 mb-1.5">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className={`text-xs font-800 px-2.5 py-0.5 rounded border ${getSeverityColor(report.severity_level)}`} style={{ fontWeight: 800 }}>
                          {report.severity_level?.toUpperCase()}
                        </span>
                        <span className="text-sm font-700 text-foreground" style={{ fontWeight: 700 }}>{report.pollution_type}</span>
                      </div>
                      <span className="text-xs text-muted-foreground whitespace-nowrap flex-shrink-0">{getTimeAgo(report.created_at)}</span>
                    </div>
                    <div className="text-xs text-muted-foreground mb-1.5">{report.location_description}</div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-muted-foreground/60 font-mono truncate max-w-[120px]">{report.id?.slice(0, 8).toUpperCase()}</span>
                      <span className="text-xs font-700 text-yellow-400" style={{ fontWeight: 700 }}>{report.status}</span>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Bottom Stats */}
            <div className="mt-6 pt-5 border-t border-border grid grid-cols-3 gap-4">
              {[
                { value: '94.3K', label: 'TOTAL REPORTS', color: 'text-primary' },
                { value: '< 4hr', label: 'AVG RESPONSE', color: 'text-yellow-400' },
                { value: '73%', label: 'RESOLVED', color: 'text-green-400' },
              ].map((s) => (
                <div key={s.label} className="text-center">
                  <div className={`text-xl font-800 tabular-nums ${s.color}`} style={{ fontWeight: 800 }}>{s.value}</div>
                  <div className="text-xs text-muted-foreground tracking-wider mt-0.5">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Emergency Contact */}
          <div className="glass-card rounded-2xl p-6 border border-red-400/20 bg-red-400/5">
            <div className="flex items-center gap-2 mb-3">
              <AlertTriangle size={16} className="text-red-400" />
              <h3 className="text-base font-700 text-foreground" style={{ fontWeight: 700 }}>Critical Emergency?</h3>
            </div>
            <p className="text-sm text-muted-foreground mb-4">
              For active oil spills or mass wildlife casualties requiring immediate response:
            </p>
            <a
              href="tel:+18002480111"
              className="flex items-center justify-center gap-2 w-full py-2.5 rounded-full border border-red-400/40 text-red-400 text-sm font-600 hover:bg-red-400/10 transition-colors"
              style={{ fontWeight: 600 }}
            >
              Emergency Hotline: +1 800-248-0111
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}