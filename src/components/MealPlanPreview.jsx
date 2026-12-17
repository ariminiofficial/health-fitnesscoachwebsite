import React, { useState } from 'react';
import { MEAL_PLANS, BRAND } from '../data/coachingData';
import MacroOrbit3D from './MacroOrbit3D';
import CanvasErrorBoundary from './CanvasErrorBoundary';
import { Clock, UtensilsCrossed, MessageCircle } from 'lucide-react';

export default function MealPlanPreview({ theme }) {
  const [selectedId, setSelectedId] = useState(MEAL_PLANS[0].id);
  const activePlan = MEAL_PLANS.find((p) => p.id === selectedId) || MEAL_PLANS[0];

  const waHref = `https://wa.me/${BRAND.phones[0].wa}?text=${encodeURIComponent(
    `Hello Neelam & Jitendra! Please customize a Personalised Meal Plan for my goal: ${activePlan.label}.`
  )}`;

  return (
    <div className="space-y-8">
      {/* Goal Selector Tabs */}
      <div className="flex flex-wrap justify-center gap-2.5">
        {MEAL_PLANS.map((plan) => {
          const active = plan.id === selectedId;
          return (
            <button
              key={plan.id}
              type="button"
              onClick={() => setSelectedId(plan.id)}
              className="px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border transition-all cursor-pointer"
              style={{
                backgroundColor: active ? '#154d32' : 'var(--bg-card)',
                color: active ? '#ffffff' : 'var(--text-secondary)',
                borderColor: active ? '#e5b454' : 'var(--border-card)',
              }}
            >
              {plan.label}
            </button>
          );
        })}
      </div>

      <div className="grid lg:grid-cols-12 gap-8 items-start">
        {/* Left: 3D Macro Orbit */}
        <div className="lg:col-span-5 space-y-4">
          <CanvasErrorBoundary fallbackTitle="3D Macro Balance Sphere">
            <MacroOrbit3D activePlan={activePlan} theme={theme} />
          </CanvasErrorBoundary>
          <div
            className="p-5 rounded-2xl border space-y-3"
            style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-card)' }}
          >
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--accent-gold)' }}>
              <UtensilsCrossed className="w-4 h-4" />
              3D Macro Balance — {activePlan.label}
            </div>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              {activePlan.summary}
            </p>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-transform hover:scale-105"
              style={{ backgroundColor: 'var(--accent-gold)', color: '#101214' }}
            >
              <MessageCircle className="w-4 h-4" />
              Get My Custom Meal Plan on WhatsApp
            </a>
          </div>
        </div>

        {/* Right: Sample Daily Routine Timeline */}
        <div
          className="lg:col-span-7 rounded-3xl border p-6 sm:p-7 space-y-4"
          style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-subtle)' }}
        >
          <div className="flex items-center justify-between flex-wrap gap-2 pb-3 border-b" style={{ borderColor: 'var(--border-card)' }}>
            <div>
              <h3 className="text-xl font-bold font-serif-display" style={{ color: 'var(--text-primary)' }}>
                Sample Day: {activePlan.label}
              </h3>
              <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                100% adaptable for Vegetarian, Non-Vegetarian, or Jain households
              </p>
            </div>
            <span
              className="px-3 py-1 rounded-full text-[11px] font-bold"
              style={{ backgroundColor: 'var(--bg-elevated)', color: 'var(--accent-emerald)' }}
            >
              Home-Kitchen Friendly
            </span>
          </div>

          <div className="space-y-3">
            {activePlan.schedule.map((row) => (
              <div
                key={row.time}
                className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 p-3.5 rounded-2xl border"
                style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-card)' }}
              >
                <div className="flex items-center gap-2 sm:w-44 shrink-0">
                  <Clock className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--accent-gold)' }} />
                  <span className="text-xs font-bold" style={{ color: 'var(--accent-gold)' }}>
                    {row.time}
                  </span>
                  <span className="text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>
                    • {row.slot}
                  </span>
                </div>
                <p className="text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  {row.meal}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
