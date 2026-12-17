import React, { useEffect, useState } from 'react';
import { Phone, MessageCircle, Sparkles, ArrowDown, ShieldCheck } from 'lucide-react';
import { BRAND } from './data/coachingData';
import Navbar from './components/Navbar';
import VitalityGlobe3D from './components/VitalityGlobe3D';
import ServicesGrid from './components/ServicesGrid';
import MealPlanPreview from './components/MealPlanPreview';
import WellnessQuiz from './components/WellnessQuiz';
import TransformationSection from './components/TransformationSection';
import BusinessCard3D from './components/BusinessCard3D';
import FooterAndFloatingCTA from './components/FooterAndFloatingCTA';
import CanvasErrorBoundary from './components/CanvasErrorBoundary';

export default function App() {
  const [theme, setTheme] = useState('light');
  const [lang, setLang] = useState('en');
  const [selectedZoneId, setSelectedZoneId] = useState('brain');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'));
  const toggleLang = () => setLang((l) => (l === 'en' ? 'hi' : 'en'));

  return (
    <div id="top" className="min-h-screen flex flex-col">
      <Navbar theme={theme} toggleTheme={toggleTheme} lang={lang} toggleLang={toggleLang} />

      <main className="flex-1">
        {/* HERO + 3D VITALITY MAP */}
        <section
          id="vitality-map"
          className="relative py-12 sm:py-16 lg:py-20 overflow-hidden"
          style={{ backgroundImage: 'var(--glow-hero)' }}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            {/* Hero Intro Header */}
            <div className="text-center max-w-4xl mx-auto space-y-5">
              <div
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold border"
                style={{
                  backgroundColor: 'var(--bg-card)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--accent-gold)',
                }}
              >
                <Sparkles className="w-3.5 h-3.5" />
                {lang === 'hi'
                  ? 'नीलम और जितेंद्र • पर्सनलाइज़्ड हेल्थ एवं फिटनेस कोचिंग'
                  : 'Neelam & Jitendra • Personalized Holistic Coaching'}
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-tight">
                <span className="block font-serif-display" style={{ color: 'var(--text-primary)' }}>
                  {lang === 'hi' ? 'आपका स्वास्थ्य, आपकी शक्ति' : 'Transform Your Health.'}
                </span>
                <span
                  className="font-serif-display italic text-2xl sm:text-4xl lg:text-5xl block mt-2"
                  style={{ color: 'var(--accent-gold)' }}
                >
                  {lang === 'hi' ? BRAND.taglineHi : BRAND.tagline}
                </span>
              </h1>

              <p className="text-sm sm:text-base max-w-2xl mx-auto leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                {lang === 'hi'
                  ? 'वज़न प्रबंधन, पाचन, हड्डियों, मस्तिष्क, त्वचा, हृदय और बच्चों के स्वास्थ्य के लिए घर-आधारित कस्टम आहार योजना और जीवनशैली मार्गदर्शन।'
                  : 'From Weight Loss & Lean Weight Gain to Gut, Brain, Bone, Skin, Heart & Child Health — explore your body’s needs on our interactive 3D Vitality Core and book a custom home-kitchen plan.'}
              </p>

              {/* Direct Call & WhatsApp Action Strip */}
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <a
                  href={`https://wa.me/${BRAND.phones[0].wa}?text=${encodeURIComponent(
                    'Hello Neelam & Jitendra! I would like to book an appointment.'
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl text-sm font-bold shadow-lg transition-transform hover:scale-105"
                  style={{
                    background: 'linear-gradient(135deg, #1b6b4a, #154d32)',
                    color: '#ffffff',
                    border: '1px solid rgba(229, 180, 84, 0.45)',
                  }}
                >
                  <MessageCircle className="w-4 h-4" />
                  Book via WhatsApp ({BRAND.phones[0].raw})
                </a>

                <a
                  href={`tel:${BRAND.phones[1].tel}`}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl text-sm font-bold border transition-transform hover:scale-105"
                  style={{
                    backgroundColor: 'var(--bg-card)',
                    borderColor: 'var(--border-subtle)',
                    color: 'var(--text-primary)',
                  }}
                >
                  <Phone className="w-4 h-4" style={{ color: 'var(--accent-gold)' }} />
                  Call {BRAND.phones[1].display}
                </a>

                <a
                  href="#wellness-quiz"
                  className="inline-flex items-center gap-1.5 px-4 py-3 rounded-2xl text-sm font-semibold hover:underline"
                  style={{ color: 'var(--accent-gold)' }}
                >
                  Free BMI &amp; Goal Check
                  <ArrowDown className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Interactive 3D Vitality Core */}
            <CanvasErrorBoundary fallbackTitle="3D Vitality Core">
              <VitalityGlobe3D
                theme={theme}
                selectedZoneId={selectedZoneId}
                onSelectZone={setSelectedZoneId}
              />
            </CanvasErrorBoundary>
          </div>
        </section>

        {/* ALL 12 SERVICES */}
        <section id="services" className="py-16 sm:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="text-center max-w-2xl mx-auto space-y-3">
              <span className="text-xs font-bold uppercase tracking-widest" style={{ color: 'var(--accent-terracotta)' }}>
                Services We Offer
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold font-serif-display" style={{ color: 'var(--text-primary)' }}>
                12 Complete Pillars of Health &amp; Fitness
              </h2>
              <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                Click any service to view its 3D Vitality Zone or start an immediate WhatsApp inquiry with Neelam &amp; Jitendra.
              </p>
            </div>

            <ServicesGrid lang={lang} onFocusZone={setSelectedZoneId} />
          </div>
        </section>

        {/* 3D MACRO ORBIT & PERSONALISED MEAL PLANNER */}
        <section
          id="meal-planner"
          className="py-16 sm:py-20 border-y"
          style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-subtle)' }}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="text-center max-w-2xl mx-auto space-y-3">
              <span className="text-xs font-bold uppercase tracking-widest" style={{ color: 'var(--accent-gold)' }}>
                3D Nutrition Visualization
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold font-serif-display" style={{ color: 'var(--text-primary)' }}>
                Personalised Meal Plan &amp; Macro Orbit
              </h2>
              <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                Switch between goals to watch the 3D nutrition sphere rebalance proteins, smart carbs, fats, and sample daily routines.
              </p>
            </div>

            <MealPlanPreview theme={theme} />
          </div>
        </section>

        {/* SMART DIAGNOSTIC QUIZ -> PREFILLED WHATSAPP */}
        <section id="wellness-quiz" className="py-16 sm:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="text-center max-w-2xl mx-auto space-y-3">
              <span className="text-xs font-bold uppercase tracking-widest" style={{ color: 'var(--accent-emerald)' }}>
                Instant Health Assessment
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold font-serif-display" style={{ color: 'var(--text-primary)' }}>
                Calculate Your Snapshot &amp; Book in 1 Click
              </h2>
              <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                Adjust your metrics below and send your pre-filled goal summary directly to Neelam or Jitendra on WhatsApp.
              </p>
            </div>

            <WellnessQuiz />
          </div>
        </section>

        {/* TRANSFORMATION TIMELINE */}
        <section
          className="py-16 sm:py-20 border-y"
          style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-subtle)' }}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="text-center max-w-2xl mx-auto space-y-3">
              <span className="text-xs font-bold uppercase tracking-widest" style={{ color: 'var(--accent-gold)' }}>
                How Coaching Works
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold font-serif-display" style={{ color: 'var(--text-primary)' }}>
                From First Call to Lifelong Habits
              </h2>
            </div>

            <TransformationSection />
          </div>
        </section>

        {/* INTERACTIVE 3D FLIPPING BUSINESS CARD */}
        <section id="digital-card" className="py-16 sm:py-20">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-center">
            <div className="space-y-3 max-w-2xl mx-auto">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest" style={{ color: 'var(--accent-gold)' }}>
                <ShieldCheck className="w-4 h-4" />
                3D Digital Twin of Your Card
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold font-serif-display" style={{ color: 'var(--text-primary)' }}>
                Interactive 3D Business Card
              </h2>
              <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                Tap to flip between the Charcoal &amp; Gold front and the Emerald 12-Service back—with clickable WhatsApp &amp; phone links.
              </p>
            </div>

            <BusinessCard3D />
          </div>
        </section>
      </main>

      <FooterAndFloatingCTA lang={lang} />
    </div>
  );
}
