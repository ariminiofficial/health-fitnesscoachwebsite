import React, { useState } from 'react';
import { SERVICES, BRAND } from '../data/coachingData';
import { MessageCircle, CheckCircle2, Sparkles } from 'lucide-react';

const CATEGORIES = ['All (12)', 'Body Composition', 'Organ & Vitality', 'Nutrition & Lifestyle'];

export default function ServicesGrid({ lang, onFocusZone }) {
  const [category, setCategory] = useState('All (12)');
  const [expandedId, setExpandedId] = useState('weight-loss');

  const filtered =
    category === 'All (12)' ? SERVICES : SERVICES.filter((s) => s.category === category);

  return (
    <div className="space-y-8">
      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center justify-center gap-2.5">
        {CATEGORIES.map((cat) => {
          const active = cat === category;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className="px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border transition-all cursor-pointer"
              style={{
                backgroundColor: active ? 'var(--accent-gold)' : 'var(--bg-card)',
                color: active ? '#101214' : 'var(--text-secondary)',
                borderColor: active ? 'var(--accent-gold)' : 'var(--border-card)',
              }}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* 12 Services Cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((srv, idx) => {
          const isSelected = expandedId === srv.id;
          const waHref = `https://wa.me/${BRAND.phones[0].wa}?text=${encodeURIComponent(
            `Hello Neelam & Jitendra! I would like to book an appointment for "${srv.name}".`
          )}`;

          return (
            <div
              key={srv.id}
              onClick={() => {
                setExpandedId(srv.id);
                if (onFocusZone) onFocusZone(srv.zoneId);
              }}
              className="group relative rounded-2xl p-5 border transition-all duration-300 cursor-pointer flex flex-col justify-between hover:-translate-y-1"
              style={{
                backgroundColor: 'var(--bg-card)',
                borderColor: isSelected ? 'var(--accent-gold)' : 'var(--border-card)',
                boxShadow: isSelected ? '0 16px 36px -12px rgba(229, 180, 84, 0.2)' : 'none',
              }}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span
                    className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full"
                    style={{
                      backgroundColor: 'var(--bg-elevated)',
                      color: 'var(--accent-emerald)',
                    }}
                  >
                    <span className="text-[10px]" style={{ color: 'var(--accent-terracotta)' }}>
                      ◆
                    </span>
                    {srv.category}
                  </span>
                  <span className="text-xs font-mono opacity-45">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>

                <h3 className="text-lg font-bold mb-1" style={{ color: 'var(--text-primary)' }}>
                  {lang === 'hi' ? `${srv.nameHi} (${srv.name})` : srv.name}
                </h3>
                <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--text-secondary)' }}>
                  {srv.short}
                </p>

                <p className="text-xs leading-relaxed mb-4" style={{ color: 'var(--text-muted)' }}>
                  {srv.details}
                </p>

                <div className="space-y-1.5 mb-5">
                  {srv.highlights.map((hl) => (
                    <div
                      key={hl}
                      className="flex items-center gap-2 text-xs font-medium"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--accent-emerald)' }} />
                      <span>{hl}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div
                className="pt-3 border-t flex items-center justify-between gap-2"
                style={{ borderColor: 'var(--border-card)' }}
                onClick={(e) => e.stopPropagation()}
              >
                <a
                  href="#vitality-map"
                  onClick={() => onFocusZone && onFocusZone(srv.zoneId)}
                  className="text-xs font-semibold inline-flex items-center gap-1 hover:underline"
                  style={{ color: 'var(--accent-gold)' }}
                >
                  <Sparkles className="w-3 h-3" />
                  View in 3D ({srv.zoneLabel})
                </a>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-transform hover:scale-105"
                  style={{
                    backgroundColor: '#154d32',
                    color: '#ffffff',
                  }}
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  Enquire
                </a>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
