import React, { useState } from 'react';
import { RotateCw, Phone, MessageCircle, Sparkles } from 'lucide-react';
import { BRAND, SERVICES } from '../data/coachingData';

export default function BusinessCard3D() {
  const [flipped, setFlipped] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -py * 12, y: px * 16 });
  };

  const resetTilt = () => setTilt({ x: 0, y: 0 });

  const leftCol = SERVICES.slice(0, 6);
  const rightCol = SERVICES.slice(6, 12);

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => setFlipped((f) => !f)}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold border cursor-pointer transition-transform hover:scale-105 shadow-sm"
          style={{
            backgroundColor: 'var(--bg-card)',
            borderColor: 'var(--border-subtle)',
            color: 'var(--accent-gold)',
          }}
        >
          <RotateCw className="w-3.5 h-3.5" />
          {flipped ? 'Flip to Front (Neelam & Jitendra)' : 'Flip to Back (All 12 Services)'}
        </button>
        <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
          Hover to tilt in 3D • Tap card to flip
        </span>
      </div>

      {/* 3D Card Stage */}
      <div
        className="w-full max-w-[540px] aspect-[1.72/1] perspective-1200 cursor-pointer"
        onMouseMove={handleMouseMove}
        onMouseLeave={resetTilt}
        onClick={() => setFlipped((f) => !f)}
      >
        <div
          className="relative w-full h-full preserve-3d transition-transform duration-700 ease-out"
          style={{
            transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y + (flipped ? 180 : 0)}deg)`,
          }}
        >
          {/* FRONT OF CARD (Charcoal Diamond + Gold Script) */}
          <div
            className="absolute inset-0 backface-hidden rounded-2xl overflow-hidden border shadow-2xl card-diamond-texture flex flex-col justify-between p-5 sm:p-7"
            style={{
              backgroundColor: '#17191c',
              borderColor: 'rgba(229, 180, 84, 0.38)',
              boxShadow: '0 28px 65px -12px rgba(0,0,0,0.65)',
            }}
          >
            {/* Subtle centered diamond outline like physical card */}
            <div
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[56%] aspect-square rotate-45 border pointer-events-none"
              style={{ borderColor: 'rgba(255,255,255,0.06)' }}
            />

            {/* Top Row: Names */}
            <div className="relative z-10 flex items-start justify-between">
              <div className="text-white font-semibold leading-tight text-sm sm:text-base tracking-wide">
                <div>Neelam</div>
                <div>Jitendra</div>
              </div>
              <span className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-widest px-2.5 py-1 rounded-full bg-white/5 text-amber-300 border border-amber-400/25">
                <Sparkles className="w-3 h-3" /> Front
              </span>
            </div>

            {/* Center Gold Brush Title */}
            <div className="relative z-10 text-center my-auto px-2">
              <div className="inline-flex items-center gap-2 sm:gap-3">
                <span className="text-amber-500/80 text-base sm:text-xl">✦</span>
                <h4
                  className="font-script-gold text-2xl sm:text-4xl font-bold tracking-wide"
                  style={{
                    background: 'linear-gradient(180deg, #fce39d 0%, #e5b454 55%, #b98225 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    filter: 'drop-shadow(0 2px 6px rgba(229,180,84,0.25))',
                  }}
                >
                  HEALTH &amp; FITNESS COACH
                </h4>
                <span className="text-amber-500/80 text-base sm:text-xl">✦</span>
              </div>
            </div>

            {/* Bottom Row: Tagline + WhatsApp Numbers */}
            <div className="relative z-10 flex items-end justify-between gap-3">
              <div className="flex-1">
                <p className="text-white/95 text-xs sm:text-sm font-medium tracking-wide pb-1.5 border-b border-[#d95d39]">
                  {BRAND.tagline}
                </p>
              </div>
              <div
                className="space-y-1 text-right text-[11px] sm:text-xs font-semibold text-white shrink-0"
                onClick={(e) => e.stopPropagation()}
              >
                {BRAND.phones.map((p) => (
                  <a
                    key={p.raw}
                    href={`https://wa.me/${p.wa}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-end gap-1.5 hover:text-emerald-400 transition-colors"
                  >
                    <span className="w-4 h-4 rounded-full bg-emerald-500 text-white inline-flex items-center justify-center">
                      <MessageCircle className="w-2.5 h-2.5" />
                    </span>
                    <span>{p.raw}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* BACK OF CARD (Crisp White + Forest Green + Red Diamonds) */}
          <div
            className="absolute inset-0 backface-hidden rotate-y-180 rounded-2xl overflow-hidden border shadow-2xl flex flex-col justify-between p-5 sm:p-7"
            style={{
              backgroundColor: '#fcfdfc',
              borderColor: 'rgba(21, 77, 50, 0.25)',
              color: '#154d32',
              boxShadow: '0 28px 65px -12px rgba(0,0,0,0.45)',
            }}
          >
            {/* Header */}
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded bg-emerald-900/10 text-emerald-900">
                Back Side
              </span>
              <h4 className="text-sm sm:text-base font-bold text-[#9c321b] border-b-2 border-dotted border-[#9c321b] pb-0.5">
                Services we offer :
              </h4>
              <span className="w-12" />
            </div>

            {/* Two-Column 12 Services Grid matching physical card */}
            <div className="grid grid-cols-2 gap-x-4 sm:gap-x-8 gap-y-1 my-auto text-[11px] sm:text-xs font-bold text-[#154d32]">
              <ul className="space-y-1 sm:space-y-1.5">
                {leftCol.map((item) => (
                  <li key={item.id} className="flex items-center gap-1.5">
                    <span className="text-[#c84228] text-[9px]">◆</span>
                    <span className="truncate">{item.name}</span>
                  </li>
                ))}
              </ul>
              <ul className="space-y-1 sm:space-y-1.5">
                {rightCol.map((item) => (
                  <li key={item.id} className="flex items-center gap-1.5">
                    <span className="text-[#c84228] text-[9px]">◆</span>
                    <span className="truncate">{item.name}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Bottom Forest Green Ribbon */}
            <div className="flex flex-col items-center gap-1" onClick={(e) => e.stopPropagation()}>
              <div
                className="inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-0.5 px-4 py-1.5 rounded-md text-white text-[11px] sm:text-xs font-semibold shadow-sm"
                style={{ backgroundColor: '#154d32' }}
              >
                <span className="inline-flex items-center gap-1">
                  <Phone className="w-3 h-3 text-amber-300" />
                  Call now
                </span>
                {BRAND.phones.map((p) => (
                  <a
                    key={p.raw}
                    href={`tel:${p.tel}`}
                    className="underline decoration-amber-300/60 hover:text-amber-300 transition-colors"
                  >
                    {p.display}
                  </a>
                ))}
              </div>
              <span className="text-[11px] sm:text-xs font-semibold text-[#17281e]">
                Book your appointment !
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
