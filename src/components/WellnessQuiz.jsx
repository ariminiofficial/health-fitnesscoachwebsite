import React, { useMemo, useState } from 'react';
import { SERVICES, BRAND } from '../data/coachingData';
import { Activity, MessageCircle, Phone, Check, Sparkles } from 'lucide-react';

export default function WellnessQuiz() {
  const [name, setName] = useState('');
  const [age, setAge] = useState(32);
  const [heightCm, setHeightCm] = useState(168);
  const [weightKg, setWeightKg] = useState(72);
  const [activity, setActivity] = useState('Moderate (Walks / Light Exercise)');
  const [selectedServices, setSelectedServices] = useState(['Weight Loss', 'Personalised Meal Plan']);
  const [coachPref, setCoachPref] = useState(0); // 0 -> 7219383636, 1 -> 8855017233
  const [slot, setSlot] = useState('Morning (8 AM – 12 PM)');

  const toggleService = (srvName) => {
    setSelectedServices((prev) =>
      prev.includes(srvName) ? (prev.length > 1 ? prev.filter((s) => s !== srvName) : prev) : [...prev, srvName]
    );
  };

  const metrics = useMemo(() => {
    const hMeters = Math.max(1.0, heightCm / 100);
    const bmi = Number((weightKg / (hMeters * hMeters)).toFixed(1));
    let category = 'Healthy Range';
    let color = '#2fb373';
    if (bmi < 18.5) {
      category = 'Underweight / Lean Gain Focus';
      color = '#e5b454';
    } else if (bmi >= 25 && bmi < 30) {
      category = 'Slightly Above Ideal / Fat-Loss Focus';
      color = '#f08a5d';
    } else if (bmi >= 30) {
      category = 'High Priority Metabolic Reset';
      color = '#d95d39';
    }

    const hydrationLiters = Number(Math.max(2.0, weightKg * 0.035).toFixed(1));
    const proteinGrams = Math.round(weightKg * 1.1);

    return { bmi, category, color, hydrationLiters, proteinGrams };
  }, [heightCm, weightKg]);

  const targetPhone = BRAND.phones[coachPref] || BRAND.phones[0];

  const prefilledMessage = useMemo(() => {
    return [
      `Hello Neelam & Jitendra!`,
      `I would like to book an appointment from your website.`,
      name ? `• Name: ${name}` : null,
      `• Age: ${age} yrs | Height: ${heightCm} cm | Weight: ${weightKg} kg`,
      `• Calculated BMI: ${metrics.bmi} (${metrics.category})`,
      `• Activity: ${activity}`,
      `• Goals Selected: ${selectedServices.join(', ')}`,
      `• Preferred Slot: ${slot}`,
    ]
      .filter(Boolean)
      .join('\n');
  }, [name, age, heightCm, weightKg, metrics, activity, selectedServices, slot]);

  const waHref = `https://wa.me/${targetPhone.wa}?text=${encodeURIComponent(prefilledMessage)}`;

  return (
    <div className="grid lg:grid-cols-12 gap-8 items-start">
      {/* Left: Interactive Quiz Form */}
      <div
        className="lg:col-span-7 rounded-3xl border p-6 sm:p-8 space-y-6"
        style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-subtle)' }}
      >
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--accent-gold)' }}>
          <Activity className="w-4 h-4" />
          Smart Wellness Diagnostic &amp; Instant Booking
        </div>

        {/* Step 1: Select Goals */}
        <div className="space-y-2.5">
          <label className="block text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
            1. What would you like help with? (Select 1 or more)
          </label>
          <div className="flex flex-wrap gap-2">
            {SERVICES.map((srv) => {
              const active = selectedServices.includes(srv.name);
              return (
                <button
                  key={srv.id}
                  type="button"
                  onClick={() => toggleService(srv.name)}
                  className="px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer inline-flex items-center gap-1.5"
                  style={{
                    backgroundColor: active ? '#154d32' : 'var(--bg-elevated)',
                    color: active ? '#ffffff' : 'var(--text-secondary)',
                    borderColor: active ? '#e5b454' : 'var(--border-card)',
                  }}
                >
                  {active && <Check className="w-3 h-3 text-amber-300" />}
                  {srv.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 2: Body Sliders */}
        <div className="grid sm:grid-cols-3 gap-4">
          <div className="p-3.5 rounded-2xl border space-y-2" style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-card)' }}>
            <div className="flex justify-between text-xs font-semibold">
              <span style={{ color: 'var(--text-secondary)' }}>Age</span>
              <span style={{ color: 'var(--accent-gold)' }}>{age} yrs</span>
            </div>
            <input
              type="range"
              min="8"
              max="80"
              value={age}
              onChange={(e) => setAge(Number(e.target.value))}
              className="w-full coach-slider"
            />
          </div>

          <div className="p-3.5 rounded-2xl border space-y-2" style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-card)' }}>
            <div className="flex justify-between text-xs font-semibold">
              <span style={{ color: 'var(--text-secondary)' }}>Height</span>
              <span style={{ color: 'var(--accent-gold)' }}>{heightCm} cm</span>
            </div>
            <input
              type="range"
              min="110"
              max="205"
              value={heightCm}
              onChange={(e) => setHeightCm(Number(e.target.value))}
              className="w-full coach-slider"
            />
          </div>

          <div className="p-3.5 rounded-2xl border space-y-2" style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-card)' }}>
            <div className="flex justify-between text-xs font-semibold">
              <span style={{ color: 'var(--text-secondary)' }}>Weight</span>
              <span style={{ color: 'var(--accent-gold)' }}>{weightKg} kg</span>
            </div>
            <input
              type="range"
              min="22"
              max="150"
              value={weightKg}
              onChange={(e) => setWeightKg(Number(e.target.value))}
              className="w-full coach-slider"
            />
          </div>
        </div>

        {/* Step 3: Name, Activity, Coach Line & Time Slot */}
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold mb-1.5" style={{ color: 'var(--text-secondary)' }}>
              Your Name (Optional)
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Priya Sharma"
              className="w-full px-3.5 py-2.5 rounded-xl border text-sm outline-none"
              style={{
                backgroundColor: 'var(--bg-elevated)',
                borderColor: 'var(--border-card)',
                color: 'var(--text-primary)',
              }}
            />
          </div>

          <div>
            <label className="block text-xs font-semibold mb-1.5" style={{ color: 'var(--text-secondary)' }}>
              Daily Activity Level
            </label>
            <select
              value={activity}
              onChange={(e) => setActivity(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border text-sm outline-none"
              style={{
                backgroundColor: 'var(--bg-elevated)',
                borderColor: 'var(--border-card)',
                color: 'var(--text-primary)',
              }}
            >
              <option>Sedentary (Desk / Minimal Walk)</option>
              <option>Moderate (Walks / Light Exercise)</option>
              <option>Active (Gym / Yoga / Sports)</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold mb-1.5" style={{ color: 'var(--text-secondary)' }}>
              Preferred Call / WhatsApp Line
            </label>
            <select
              value={coachPref}
              onChange={(e) => setCoachPref(Number(e.target.value))}
              className="w-full px-3.5 py-2.5 rounded-xl border text-sm outline-none"
              style={{
                backgroundColor: 'var(--bg-elevated)',
                borderColor: 'var(--border-card)',
                color: 'var(--text-primary)',
              }}
            >
              <option value={0}>+91 7219383636 (Primary Line)</option>
              <option value={1}>+91 8855017233 (Secondary Line)</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold mb-1.5" style={{ color: 'var(--text-secondary)' }}>
              Preferred Consultation Window
            </label>
            <select
              value={slot}
              onChange={(e) => setSlot(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border text-sm outline-none"
              style={{
                backgroundColor: 'var(--bg-elevated)',
                borderColor: 'var(--border-card)',
                color: 'var(--text-primary)',
              }}
            >
              <option>Morning (8 AM – 12 PM)</option>
              <option>Afternoon (12 PM – 4 PM)</option>
              <option>Evening (4 PM – 8 PM)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Right: Live Personalized Wellness Snapshot + Pre-filled WhatsApp Send */}
      <div
        className="lg:col-span-5 rounded-3xl border p-6 sm:p-8 space-y-5 relative overflow-hidden"
        style={{
          backgroundColor: 'var(--bg-card)',
          borderColor: 'var(--accent-gold)',
          boxShadow: '0 22px 50px -15px rgba(229, 180, 84, 0.18)',
        }}
      >
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--accent-gold)' }}>
            <Sparkles className="w-4 h-4" />
            Live Wellness Snapshot
          </span>
          <span
            className="px-2.5 py-1 rounded-full text-[11px] font-bold"
            style={{ backgroundColor: 'var(--bg-elevated)', color: metrics.color }}
          >
            BMI: {metrics.bmi}
          </span>
        </div>

        <div>
          <div className="text-xl font-bold font-serif-display" style={{ color: 'var(--text-primary)' }}>
            {metrics.category}
          </div>
          <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>
            Estimated targets before your 1-on-1 coaching customization:
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="p-4 rounded-2xl border" style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-card)' }}>
            <div className="text-[11px] uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>
              Daily Hydration
            </div>
            <div className="text-2xl font-extrabold mt-0.5" style={{ color: 'var(--accent-emerald)' }}>
              {metrics.hydrationLiters} L
            </div>
          </div>
          <div className="p-4 rounded-2xl border" style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-card)' }}>
            <div className="text-[11px] uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>
              Daily Protein Base
            </div>
            <div className="text-2xl font-extrabold mt-0.5" style={{ color: 'var(--accent-gold)' }}>
              ~{metrics.proteinGrams} g
            </div>
          </div>
        </div>

        <div
          className="p-4 rounded-2xl border text-xs whitespace-pre-line leading-relaxed font-mono"
          style={{
            backgroundColor: 'var(--bg-elevated)',
            borderColor: 'var(--border-card)',
            color: 'var(--text-secondary)',
          }}
        >
          {prefilledMessage}
        </div>

        <div className="space-y-2.5 pt-1">
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl text-sm font-bold shadow-lg transition-transform hover:scale-[1.02]"
            style={{
              background: 'linear-gradient(135deg, #1b6b4a, #154d32)',
              color: '#ffffff',
              border: '1px solid rgba(229, 180, 84, 0.45)',
            }}
          >
            <MessageCircle className="w-4 h-4" />
            Send Snapshot &amp; Book on WhatsApp ({targetPhone.display})
          </a>

          <a
            href={`tel:${targetPhone.tel}`}
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold border transition-colors"
            style={{
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-primary)',
            }}
          >
            <Phone className="w-3.5 h-3.5" style={{ color: 'var(--accent-gold)' }} />
            Or Call Now: {targetPhone.display}
          </a>
        </div>
      </div>
    </div>
  );
}
