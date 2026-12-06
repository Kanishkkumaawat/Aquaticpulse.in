'use client';
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Users, CheckCircle, Loader2, AlertTriangle, Globe, Heart } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';

interface VolunteerFormData {
  fullName: string;
  email: string;
  skills: string;
  region: string;
  motivation?: string;
  availability: string;
}

const SKILLS_OPTIONS = [
  'Marine Biology',
  'Diving / Snorkeling',
  'Photography / Videography',
  'Data Analysis',
  'Boat Operation',
  'Chemistry / Research',
  'Environmental Science',
  'Community Outreach',
  'Software / Technology',
  'Other',
];

const REGIONS = [
  'Pacific Ocean',
  'Atlantic Ocean',
  'Indian Ocean',
  'Arctic Ocean',
  'Mediterranean Sea',
  'Caribbean Sea',
  'Coral Triangle',
  'Great Barrier Reef',
  'Other',
];

const AVAILABILITY_OPTIONS = [
  'Weekends only',
  'Weekdays only',
  'Full-time',
  'Part-time (flexible)',
  'Remote / Online only',
];

const PAGE_STATS = [
  { value: '6,241+', label: 'ACTIVE VOLUNTEERS' },
  { value: '47', label: 'COUNTRIES COVERED' },
  { value: '18.7K', label: 'HOURS CONTRIBUTED' },
];

export default function VolunteerForm() {
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<VolunteerFormData>();

  const onSubmit = async (data: VolunteerFormData) => {
    setSubmitError(null);
    try {
      const supabase = createClient();
      const { error } = await supabase.from('volunteer_registrations').insert({
        full_name: data.fullName,
        email: data.email,
        skills: data.skills,
        region: data.region,
        motivation: data.motivation || null,
        availability: data.availability,
        status: 'Pending',
      });
      if (error) {
        setSubmitError('Failed to submit registration. Please try again.');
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
    reset();
  };

  return (
    <div className="max-w-screen-2xl mx-auto px-6 lg:px-10 py-10 lg:py-16">
      {/* Page Header */}
      <div className="max-w-2xl mb-8">
        <span className="text-xs font-700 tracking-widest uppercase text-primary block mb-3" style={{ fontWeight: 700 }}>
          Join the Movement
        </span>
        <h1 className="text-4xl lg:text-5xl font-800 text-foreground mb-4" style={{ fontWeight: 800 }}>
          Become a <span className="text-gradient-cyan">Volunteer</span>
        </h1>
        <p className="text-muted-foreground text-lg leading-relaxed">
          Join our global network of ocean defenders. Every skill matters — from diving to data analysis.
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
                Registration Submitted!
              </h2>
              <p className="text-muted-foreground mb-8 leading-relaxed max-w-md mx-auto">
                Welcome to the team! Our volunteer coordinator will review your application and reach out within 48 hours.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <button onClick={handleReset} className="btn-primary px-8 py-3 rounded-full text-sm font-700" style={{ fontWeight: 700 }}>
                  Register Another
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
                  Volunteer Registration
                </h2>
                <p className="text-xs text-muted-foreground mb-7">
                  All fields marked with <span className="text-primary">*</span> are required.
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
                      placeholder="Emma Larsson"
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

                {/* Skills + Region */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
                  <div>
                    <label className="block text-xs font-700 tracking-widest uppercase text-muted-foreground mb-2" style={{ fontWeight: 700 }}>
                      Primary Skill <span className="text-primary">*</span>
                    </label>
                    <select
                      {...register('skills', { required: 'Please select a skill' })}
                      defaultValue=""
                      suppressHydrationWarning
                      className={`w-full px-5 py-3 rounded-full bg-input border text-foreground text-sm focus:outline-none focus:ring-1 transition-all appearance-none cursor-pointer ${errors.skills ? 'border-red-400/60 focus:border-red-400 focus:ring-red-400/30' : 'border-border focus:border-primary/50 focus:ring-primary/30'}`}
                    >
                      <option value="" disabled className="bg-card text-muted-foreground">Select skill...</option>
                      {SKILLS_OPTIONS.map((s) => (
                        <option key={s} value={s} className="bg-card text-foreground">{s}</option>
                      ))}
                    </select>
                    {errors.skills && <p className="text-red-400 text-xs mt-1.5 flex items-center gap-1"><AlertTriangle size={11} />{errors.skills.message}</p>}
                  </div>
                  <div>
                    <label className="block text-xs font-700 tracking-widest uppercase text-muted-foreground mb-2" style={{ fontWeight: 700 }}>
                      Preferred Region <span className="text-primary">*</span>
                    </label>
                    <select
                      {...register('region', { required: 'Please select a region' })}
                      defaultValue=""
                      suppressHydrationWarning
                      className={`w-full px-5 py-3 rounded-full bg-input border text-foreground text-sm focus:outline-none focus:ring-1 transition-all appearance-none cursor-pointer ${errors.region ? 'border-red-400/60 focus:border-red-400 focus:ring-red-400/30' : 'border-border focus:border-primary/50 focus:ring-primary/30'}`}
                    >
                      <option value="" disabled className="bg-card text-muted-foreground">Select region...</option>
                      {REGIONS.map((r) => (
                        <option key={r} value={r} className="bg-card text-foreground">{r}</option>
                      ))}
                    </select>
                    {errors.region && <p className="text-red-400 text-xs mt-1.5 flex items-center gap-1"><AlertTriangle size={11} />{errors.region.message}</p>}
                  </div>
                </div>

                {/* Availability */}
                <div className="mb-5">
                  <label className="block text-xs font-700 tracking-widest uppercase text-muted-foreground mb-2" style={{ fontWeight: 700 }}>
                    Availability <span className="text-primary">*</span>
                  </label>
                  <select
                    {...register('availability', { required: 'Please select availability' })}
                    defaultValue=""
                    suppressHydrationWarning
                    className={`w-full px-5 py-3 rounded-full bg-input border text-foreground text-sm focus:outline-none focus:ring-1 transition-all appearance-none cursor-pointer ${errors.availability ? 'border-red-400/60 focus:border-red-400 focus:ring-red-400/30' : 'border-border focus:border-primary/50 focus:ring-primary/30'}`}
                  >
                    <option value="" disabled className="bg-card text-muted-foreground">Select availability...</option>
                    {AVAILABILITY_OPTIONS.map((a) => (
                      <option key={a} value={a} className="bg-card text-foreground">{a}</option>
                    ))}
                  </select>
                  {errors.availability && <p className="text-red-400 text-xs mt-1.5 flex items-center gap-1"><AlertTriangle size={11} />{errors.availability.message}</p>}
                </div>

                {/* Motivation */}
                <div className="mb-7">
                  <label className="block text-xs font-700 tracking-widest uppercase text-muted-foreground mb-2" style={{ fontWeight: 700 }}>
                    Why do you want to volunteer? <span className="text-muted-foreground normal-case tracking-normal font-400">(Optional)</span>
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Tell us what motivates you to protect our oceans..."
                    {...register('motivation')}
                    suppressHydrationWarning
                    className="w-full px-5 py-4 rounded-2xl bg-input border border-border text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/30 transition-all resize-none"
                  />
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
                    <><Loader2 size={18} className="animate-spin" />Submitting...</>
                  ) : (
                    <><Users size={18} />Join as Volunteer</>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>

        {/* RIGHT — Info Panel */}
        <div className="flex flex-col gap-5">
          {/* Why Volunteer */}
          <div className="glass-card rounded-3xl p-7 border border-border">
            <div className="flex items-center gap-2 mb-5">
              <Heart size={18} className="text-primary" />
              <h3 className="text-lg font-800 text-foreground" style={{ fontWeight: 800 }}>Why Volunteer?</h3>
            </div>
            <div className="flex flex-col gap-4">
              {[
                { title: 'Real Impact', desc: 'Your work directly contributes to ocean conservation and species protection.' },
                { title: 'Global Network', desc: 'Connect with marine scientists, conservationists, and fellow volunteers worldwide.' },
                { title: 'Skill Development', desc: 'Gain hands-on experience in marine research, data collection, and field work.' },
                { title: 'Flexible Commitment', desc: 'Volunteer on your own schedule — remote and on-site opportunities available.' },
              ].map((item) => (
                <div key={item.title} className="flex gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                  <div>
                    <div className="text-sm font-700 text-foreground mb-0.5" style={{ fontWeight: 700 }}>{item.title}</div>
                    <div className="text-xs text-muted-foreground leading-relaxed">{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Global Reach */}
          <div className="glass-card rounded-2xl p-6 border border-primary/20 bg-primary/5">
            <div className="flex items-center gap-2 mb-3">
              <Globe size={16} className="text-primary" />
              <h3 className="text-base font-700 text-foreground" style={{ fontWeight: 700 }}>Global Reach</h3>
            </div>
            <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
              Our volunteers operate across all major ocean regions, from the Arctic to the Coral Triangle. Every contribution counts toward a healthier planet.
            </p>
            <div className="grid grid-cols-3 gap-3">
              {[
                { value: '47', label: 'Countries' },
                { value: '120+', label: 'Projects' },
                { value: '98%', label: 'Satisfaction' },
              ].map((s) => (
                <div key={s.label} className="text-center p-3 rounded-xl bg-primary/10">
                  <div className="text-lg font-800 text-primary tabular-nums" style={{ fontWeight: 800 }}>{s.value}</div>
                  <div className="text-xs text-muted-foreground mt-0.5">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
