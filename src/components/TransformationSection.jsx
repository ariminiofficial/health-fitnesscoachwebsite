import React, { useState } from 'react';
import { COACHING_STEPS } from '../data/coachingData';
import { Flame, Droplets, MoonStar, Footprints } from 'lucide-react';

export default function TransformationSection() {
  const [weeks, setWeeks] = useState(12);

  const stage =
    weeks <= 4
      ? {
          badge: 'Weeks 1–4: Digestive & Energy Reset',
          energy: 68,
          sleep: 74,
          gut: 80,
          note: 'Bloating reduces, morning energy rises, and hydration & meal timing become effortless.',
        }
      : weeks <= 8
      ? {
          badge: 'Weeks 5–8: Visible Body & Skin Shift',
          energy: 84,
          sleep: 86,
          gut: 90,
          note: 'Inches drop (or clean mass builds), cravings fade, and skin clarity visibly improves.',
        }
      : {
          badge: 'Weeks 9–12+: Lifelong Lifestyle Mastery',
          energy: 95,
          sleep: 93,
          gut: 96,
          note: 'Sustainable habits lock in—supporting bone, heart, brain vitality, and long-term weight stability.',
        };

  return (
    <div className="space-y-12">
      {/* Interactive Timeline Progress Simulator */}
      <div
        className="rounded-3xl border p-6 sm:p-8 grid lg:grid-cols-12 gap-8 items-center"
        style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-subtle)' }}
      >
        <div className="lg:col-span-6 space-y-4">
          <span
            className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider"
            style={{ backgroundColor: 'var(--bg-elevated)', color: 'var(--accent-gold)' }}
          >
            {stage.badge}
          </span>
          <h3 className="text-2xl sm:text-3xl font-bold font-serif-display" style={{ color: 'var(--text-primary)' }}>
            See How Your Vitality Evolves Over {weeks} Weeks
          </h3>
          <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            {stage.note}
          </p>

          <div className="pt-2 space-y-2">
            <div className="flex justify-between text-xs font-bold">
              <span style={{ color: 'var(--text-muted)' }}>Slide Coaching Timeline</span>
              <span style={{ color: 'var(--accent-gold)' }}>{weeks} Weeks</span>
            </div>
            <input
              type="range"
              min="2"
              max="16"
              value={weeks}
              onChange={(e) => setWeeks(Number(e.target.value))}
              className="w-full coach-slider"
            />
            <div className="flex justify-between text-[11px]" style={{ color: 'var(--text-muted)' }}>
              <span>Week 2</span>
              <span>Week 8</span>
              <span>Week 16</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 grid sm:grid-cols-2 gap-4">
          {[
            { label: 'Daily Energy Score', val: stage.energy, icon: Flame, color: '#e5b454' },
            { label: 'Digestive Comfort', val: stage.gut, icon: Droplets, color: '#2fb373' },
            { label: 'Restorative Sleep', val: stage.sleep, icon: MoonStar, color: '#8cd7b4' },
            { label: 'Habit Consistency', val: Math.min(98, 55 + weeks * 3), icon: Footprints, color: '#f08a5d' },
          ].map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="p-4 rounded-2xl border space-y-2.5"
                style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-card)' }}
              >
                <div className="flex items-center justify-between">
                  <Icon className="w-4 h-4" style={{ color: stat.color }} />
                  <span className="text-lg font-extrabold" style={{ color: 'var(--text-primary)' }}>
                    {stat.val}%
                  </span>
                </div>
                <div className="text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
                  {stat.label}
                </div>
                <div className="h-1.5 w-full rounded-full overflow-hidden" style={{ backgroundColor: 'var(--border-card)' }}>
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{ width: `${stat.val}%`, backgroundColor: stat.color }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 4-Step Coaching Journey */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {COACHING_STEPS.map((item) => (
          <div
            key={item.step}
            className="p-6 rounded-2xl border space-y-3"
            style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-card)' }}
          >
            <div className="text-3xl font-extrabold font-serif-display" style={{ color: 'var(--accent-gold)' }}>
              {item.step}
            </div>
            <h4 className="text-base font-bold" style={{ color: 'var(--text-primary)' }}>
              {item.title}
            </h4>
            <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              {item.desc}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
