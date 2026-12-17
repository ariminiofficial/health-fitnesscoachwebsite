import React, { useState } from 'react';
import { Menu, X, Sun, Moon, MessageCircle, Languages } from 'lucide-react';
import { BRAND } from '../data/coachingData';

export default function Navbar({ theme, toggleTheme, lang, toggleLang }) {
  const [open, setOpen] = useState(false);

  const navLinks = [
    { href: '#vitality-map', label: lang === 'hi' ? '3D स्वास्थ्य मानचित्र' : '3D Vitality Map' },
    { href: '#services', label: lang === 'hi' ? '12 सेवाएँ' : '12 Services' },
    { href: '#meal-planner', label: lang === 'hi' ? 'आहार योजना' : 'Meal Planner' },
    { href: '#wellness-quiz', label: lang === 'hi' ? 'स्वास्थ्य जांच' : 'Wellness Quiz' },
    { href: '#digital-card', label: lang === 'hi' ? 'डिजिटल कार्ड' : '3D Card' },
  ];

  const whatsappHref = `https://wa.me/${BRAND.phones[0].wa}?text=${encodeURIComponent(
    'Hello Neelam & Jitendra! I visited your website and would like to book a Health & Fitness coaching consultation.'
  )}`;

  return (
    <header
      className="sticky top-0 z-50 backdrop-blur-xl border-b transition-colors duration-300"
      style={{
        backgroundColor: theme === 'dark' ? 'rgba(16, 18, 20, 0.86)' : 'rgba(247, 249, 246, 0.88)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-4">
        {/* Brand */}
        <a href="#top" className="flex items-center gap-3 group shrink-0">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center font-serif-display font-bold text-lg shadow-md border transition-transform group-hover:scale-105"
            style={{
              background: 'linear-gradient(135deg, #1b1d21, #143625)',
              color: '#f4cf7b',
              borderColor: 'rgba(229, 180, 84, 0.45)',
            }}
          >
            NJ
          </div>
          <div className="leading-tight">
            <div className="font-bold text-sm sm:text-base tracking-tight" style={{ color: 'var(--text-primary)' }}>
              Neelam &amp; Jitendra
            </div>
            <div
              className="text-[11px] font-semibold uppercase tracking-wider"
              style={{ color: 'var(--accent-gold)' }}
            >
              Health &amp; Fitness Coach
            </div>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium transition-colors hover:opacity-100 opacity-80"
              style={{ color: 'var(--text-primary)' }}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Controls */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          {/* Bilingual Switch */}
          <button
            type="button"
            onClick={toggleLang}
            title="Switch English / Hindi"
            className="px-2.5 py-1.5 rounded-lg text-xs font-semibold border flex items-center gap-1.5 cursor-pointer transition-all hover:scale-105"
            style={{
              backgroundColor: 'var(--bg-card)',
              borderColor: 'var(--border-card)',
              color: 'var(--text-primary)',
            }}
          >
            <Languages className="w-3.5 h-3.5" style={{ color: 'var(--accent-gold)' }} />
            <span>{lang === 'hi' ? 'EN' : 'हिं'}</span>
          </button>

          {/* Theme Flipper (Card Front Dark <-> Card Back Emerald) */}
          <button
            type="button"
            onClick={toggleTheme}
            title={theme === 'dark' ? 'Switch to Botanical Emerald (Card Back)' : 'Switch to Midnight Gold (Card Front)'}
            className="px-2.5 py-1.5 rounded-lg text-xs font-semibold border flex items-center gap-1.5 cursor-pointer transition-all hover:scale-105"
            style={{
              backgroundColor: 'var(--bg-card)',
              borderColor: 'var(--border-card)',
              color: 'var(--text-primary)',
            }}
          >
            {theme === 'dark' ? (
              <>
                <Sun className="w-3.5 h-3.5 text-amber-400" />
                <span className="hidden sm:inline">Emerald Mode</span>
              </>
            ) : (
              <>
                <Moon className="w-3.5 h-3.5 text-emerald-700" />
                <span className="hidden sm:inline">Gold Mode</span>
              </>
            )}
          </button>

          {/* WhatsApp CTA */}
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold shadow-md transition-transform hover:scale-105"
            style={{
              background: 'linear-gradient(135deg, #1b6b4a, #154d32)',
              color: '#ffffff',
              border: '1px solid rgba(229, 180, 84, 0.4)',
            }}
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>{lang === 'hi' ? 'बुक करें' : 'Book Appointment'}</span>
          </a>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden p-2 rounded-lg border cursor-pointer"
            style={{ borderColor: 'var(--border-card)', color: 'var(--text-primary)' }}
            aria-label="Toggle Menu"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <div
          className="lg:hidden border-t px-4 py-4 space-y-3"
          style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-subtle)' }}
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block py-2 text-sm font-medium"
              style={{ color: 'var(--text-primary)' }}
            >
              {link.label}
            </a>
          ))}
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold"
            style={{ backgroundColor: '#154d32', color: '#ffffff' }}
          >
            <MessageCircle className="w-4 h-4" />
            <span>WhatsApp: {BRAND.phones[0].display}</span>
          </a>
        </div>
      )}
    </header>
  );
}
