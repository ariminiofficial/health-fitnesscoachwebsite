import React from 'react';
import { Phone, MessageCircle, HeartPulse } from 'lucide-react';
import { BRAND } from '../data/coachingData';

export default function FooterAndFloatingCTA({ lang }) {
  const waPrimary = `https://wa.me/${BRAND.phones[0].wa}?text=${encodeURIComponent(
    'Hello Neelam & Jitendra! I would like to book a Health & Fitness coaching appointment.'
  )}`;

  return (
    <>
      <footer
        className="border-t mt-20 py-12"
        style={{
          backgroundColor: 'var(--bg-secondary)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 items-start">
            <div className="space-y-3">
              <div className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>
                Neelam &amp; Jitendra
              </div>
              <div className="font-serif-display text-xl font-bold tracking-wide" style={{ color: 'var(--accent-gold)' }}>
                HEALTH &amp; FITNESS COACH
              </div>
              <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                {lang === 'hi' ? BRAND.taglineHi : BRAND.tagline}
              </p>
            </div>

            <div className="space-y-2.5">
              <div className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--accent-gold)' }}>
                Book Your Appointment
              </div>
              {BRAND.phones.map((p) => (
                <div key={p.raw} className="flex items-center gap-3 text-sm">
                  <a
                    href={`tel:${p.tel}`}
                    className="inline-flex items-center gap-1.5 font-semibold hover:underline"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    <Phone className="w-3.5 h-3.5" style={{ color: 'var(--accent-gold)' }} />
                    {p.display}
                  </a>
                  <a
                    href={`https://wa.me/${p.wa}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-full"
                    style={{ backgroundColor: '#154d32', color: '#ffffff' }}
                  >
                    <MessageCircle className="w-3 h-3" />
                    WhatsApp
                  </a>
                </div>
              ))}
            </div>

            <div className="space-y-2 text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              <div className="inline-flex items-center gap-1.5 font-semibold" style={{ color: 'var(--text-secondary)' }}>
                <HeartPulse className="w-4 h-4" style={{ color: 'var(--accent-emerald)' }} />
                Holistic Wellness &amp; Nutrition Coaching
              </div>
              <p>
                Personalized meal plans and lifestyle coaching are designed for general health, fitness, and
                preventive wellness support—always consult your physician for acute medical conditions.
              </p>
            </div>
          </div>

          <div
            className="mt-10 pt-6 border-t flex flex-col sm:flex-row items-center justify-between gap-3 text-xs"
            style={{ borderColor: 'var(--border-card)', color: 'var(--text-muted)' }}
          >
            <span>© {new Date().getFullYear()} Neelam &amp; Jitendra — Health &amp; Fitness Coach. All rights reserved.</span>
            <span>Dual Card Aesthetic • Interactive 3D Wellness Experience</span>
          </div>
        </div>
      </footer>

      {/* Floating Quick-Connect Pill */}
      <div className="fixed bottom-4 right-4 z-40 flex items-center gap-2">
        <a
          href={`tel:${BRAND.phones[0].tel}`}
          className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-full text-xs font-bold shadow-xl border backdrop-blur-md transition-transform hover:scale-105"
          style={{
            backgroundColor: 'var(--bg-card)',
            borderColor: 'var(--accent-gold)',
            color: 'var(--text-primary)',
          }}
        >
          <Phone className="w-3.5 h-3.5" style={{ color: 'var(--accent-gold)' }} />
          <span className="hidden sm:inline">Call Now</span>
        </a>
        <a
          href={waPrimary}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-bold shadow-xl transition-transform hover:scale-105"
          style={{
            background: 'linear-gradient(135deg, #25D366, #154d32)',
            color: '#ffffff',
          }}
        >
          <MessageCircle className="w-4 h-4" />
          <span>WhatsApp Coach</span>
        </a>
      </div>
    </>
  );
}
