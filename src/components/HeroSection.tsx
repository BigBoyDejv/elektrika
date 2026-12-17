import React, { useEffect, useRef, useState } from 'react';
import { COMPANY_INFO } from '../data/siteData';

interface HeroSlide {
  badge: string;
  line1: string;
  highlight: string;
  line3: string;
  description: string;
  bgImage: string;
  bgPosition?: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    badge: 'EL-Mik elektro s.r.o. • Spišská Belá',
    line1: 'Elektroinštalácie',
    highlight: '& Revízie do 1000V',
    line3: 'Kežmarok & Tatry',
    description:
      'Kompletné silnoprúdové a slaboprúdové rozvody pre rodinné domy, byty, apartmány aj firmy od prípojky cez bleskozvod až po revíznu správu.',
    bgImage: '/images/hero-electrical.webp',
    bgPosition: 'object-[84%_center]',
  },
  {
    badge: 'Fotovoltika (FTV) & Smart Home',
    line1: 'Fotovoltika (FTV)',
    highlight: '& Smart Home',
    line3: 'Pre váš domov',
    description:
      'Montáž fotovoltických elektrární na kľúč s batériovým úložiskom a inteligentné riadenie domácnosti (Smart Home) pre úsporu energie a maximálny komfort.',
    bgImage: '/images/hero-solar.webp',
    bgPosition: 'object-[86%_center]',
  },
  {
    badge: 'Licencia technickej služby (SBS)',
    line1: 'Kamerové',
    highlight: '& Zabezpečovacie',
    line3: 'Systémy',
    description:
      'Certifikovaná montáž moderných IP kamerových systémov (CCTV) a elektronických alarmov pre spoľahlivú ochranu vášho domu, penziónu či firemného areálu.',
    bgImage: '/images/hero-security.webp',
    bgPosition: 'object-[76%_center]',
  },
];

export const HeroSection: React.FC = () => {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [userInteracted, setUserInteracted] = useState(false);
  const bgParallaxRef = useRef<HTMLDivElement | null>(null);
  const overlayParallaxRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let rafId: number | null = null;
    const applyParallax = () => {
      rafId = null;
      const y = window.scrollY;
      if (y >= 1000) return;
      if (bgParallaxRef.current) {
        bgParallaxRef.current.style.transform = `translate3d(0, ${y * 0.16}px, 0) scale(1.05)`;
      }
      if (overlayParallaxRef.current) {
        overlayParallaxRef.current.style.transform = `translate3d(0, ${y * 0.1}px, 0) scale(1.03)`;
      }
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(applyParallax);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    if (isPaused || userInteracted) return;
    const timer = window.setTimeout(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => window.clearTimeout(timer);
  }, [activeSlide, isPaused, userInteracted]);

  const current = HERO_SLIDES[activeSlide];

  const handlePrev = () => {
    setUserInteracted(true);
    setActiveSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const handleNext = () => {
    setUserInteracted(true);
    setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handlePrev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleNext();
    }
  };

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Hlavná prezentácia služieb"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      onKeyDown={handleKeyDown}
      className="relative min-h-[100dvh] flex items-center pt-24 pb-16 bg-[#0a0f1d] overflow-hidden"
      id="domov"
    >
      {/* Right Background: Per-slide electrical imagery with smooth crossfade & parallax */}
      <div
        ref={bgParallaxRef}
        className="absolute inset-0 z-0 bg-[#0f172a] overflow-hidden will-change-transform"
        style={{
          transform: 'translate3d(0, 0px, 0) scale(1.05)',
        }}
      >
        {HERO_SLIDES.map((slide, idx) => (
          <img
            key={slide.bgImage}
            alt={slide.badge}
            className={`absolute inset-0 w-full h-full object-cover ${
              slide.bgPosition ?? 'object-right md:object-center'
            } transition-opacity duration-700 ease-out ${
              idx === activeSlide ? 'opacity-100' : 'opacity-0'
            }`}
            decoding={idx === 0 ? 'sync' : 'async'}
            src={slide.bgImage}
          />
        ))}
        <div className="absolute inset-0 bg-black/25 pointer-events-none" />
      </div>

      {/* Mobile Golden Overlay (clean full-width readability on phones) */}
      <div
        className="md:hidden absolute inset-0 z-10 pointer-events-none"
        style={{ backgroundColor: 'rgba(234, 179, 52, 0.90)' }}
      />

      {/* Desktop Left Golden-Yellow Section matching landing.png with subtle photo bleed-through */}
      <div
        className="hidden md:block absolute inset-0 z-10 pointer-events-none"
        style={{
          clipPath:
            'polygon(0% 0%, 66.8% 0%, 55.6% 52.2%, 65.2% 49.5%, 58.8% 100%, 0% 100%)',
          backgroundColor: 'rgba(234, 179, 52, 0.90)',
        }}
      >
        <div className="w-full h-full mix-blend-multiply opacity-15">
          <img
            ref={overlayParallaxRef}
            alt=""
            aria-hidden="true"
            className="w-full h-full object-cover object-left transition-transform duration-75 ease-out will-change-transform"
            decoding="async"
            style={{
              transform: 'translate3d(0, 0px, 0) scale(1.03)',
            }}
            src={COMPANY_INFO.heroLeftOverlayUrl}
          />
        </div>
      </div>

      {/* Iconic Tapered White Lightning Bolt from landing.png (desktop/tablet) */}
      <svg
        aria-hidden="true"
        className="hidden md:block absolute inset-0 w-full h-full z-20 pointer-events-none filter drop-shadow-[-3px_2px_10px_rgba(0,0,0,0.35)]"
        preserveAspectRatio="none"
        viewBox="0 0 1000 1000"
      >
        {/* Solid White Tapered Lightning Bolt without border */}
        <polygon
          points="668,0 586,488 682,455 588,1000 646,506 554,524"
          fill="#ffffff"
        />
        {/* Subtle Moving Electric Highlight along the bolt edge */}
        <polyline
          className="animate-electric-bolt"
          fill="none"
          points="668,0 554,524 646,506 588,1000"
          stroke="#fef08a"
          strokeLinecap="round"
          strokeLinejoin="miter"
          strokeWidth="4"
        />
      </svg>

      {/* Hero Foreground Content with Animated Slide Transitions */}
      <div className="relative z-30 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-20 w-full">
        <div className="max-w-xl md:max-w-[52%] lg:max-w-[53%] xl:max-w-[590px]">
          <div className="min-h-[240px] sm:min-h-[290px] lg:min-h-[310px] flex flex-col justify-center mb-6">
            <div key={activeSlide}>
              <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] xl:text-[3.35rem] font-bold text-gray-950 uppercase tracking-tight leading-[1.06] mb-4 sm:mb-5">
                <span className="block overflow-hidden py-0.5">
                  <span
                    className="block animate-hero-line"
                    style={{ animationDelay: '0ms' }}
                  >
                    {current.line1}
                  </span>
                </span>
                <span className="block overflow-hidden py-0.5">
                  <span
                    className="block animate-hero-line text-white drop-shadow-[0_2px_10px_rgba(10,15,29,0.42)]"
                    style={{ animationDelay: '75ms' }}
                  >
                    {current.highlight}
                  </span>
                </span>
                <span className="block overflow-hidden py-0.5">
                  <span
                    className="block animate-hero-line"
                    style={{ animationDelay: '150ms' }}
                  >
                    {current.line3}
                  </span>
                </span>
              </h1>

              <p
                className="animate-hero-copy text-sm sm:text-base lg:text-[17px] text-gray-950/90 leading-relaxed font-medium max-w-lg"
                style={{ animationDelay: '210ms' }}
              >
                {current.description}
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 mb-8 sm:mb-9">
            <a
              className="btn-shimmer inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-gray-950 hover:bg-gray-900 active:scale-95 text-[#f5c042] font-extrabold text-xs uppercase tracking-wider rounded-xl shadow-xl transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white group"
              href="#dopyt"
            >
              <span>Nezáväzná cenová ponuka</span>
              <svg
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  d="M14 5l7 7m0 0l-7 7m7-7H3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2.5"
                />
              </svg>
            </a>
            <a
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-white/95 hover:bg-white text-gray-950 font-bold text-xs uppercase tracking-wider rounded-xl shadow-lg border border-white transition-all duration-200 hover:-translate-y-0.5 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-gray-950"
              href="#sluzby"
            >
              <span>Naša ponuka služieb</span>
            </a>
          </div>

          {/* Slider Controls + Progress Indicators */}
          <div className="flex items-center gap-4 mb-7">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Predchádzajúci slide"
                className="w-9 h-9 rounded-full bg-gray-950/80 hover:bg-gray-950 text-white border border-gray-950/20 flex items-center justify-center transition-all cursor-pointer active:scale-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <svg aria-hidden="true" className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2.5"
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Ďalší slide"
                className="w-9 h-9 rounded-full bg-gray-950/80 hover:bg-gray-950 text-white border border-gray-950/20 flex items-center justify-center transition-all cursor-pointer active:scale-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <svg aria-hidden="true" className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2.5"
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </button>
            </div>

            <div className="flex items-center gap-2">
              {HERO_SLIDES.map((s, idx) => {
                const isActive = idx === activeSlide;
                return (
                  <button
                    key={s.line1}
                    type="button"
                    onClick={() => {
                      setUserInteracted(true);
                      setActiveSlide(idx);
                    }}
                    aria-label={`Prejsť na slide ${idx + 1}: ${s.line1}`}
                    aria-current={isActive ? 'true' : undefined}
                    className={`h-2 rounded-full overflow-hidden cursor-pointer transition-[width] duration-300 ease-out focus:outline-none focus-visible:ring-2 focus-visible:ring-gray-950 ${
                      isActive ? 'w-11 bg-gray-950/25' : 'w-3.5 bg-gray-950/25 hover:bg-gray-950/45'
                    }`}
                  >
                    {isActive && (
                      <div
                        key={`bar-${activeSlide}`}
                        style={{
                          animationPlayState: isPaused || userInteracted ? 'paused' : 'running',
                        }}
                        className={`h-full w-full bg-gray-950 rounded-full ${
                          userInteracted ? '' : 'animate-slide-progress'
                        }`}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 pt-5 border-t border-gray-950/20 max-w-lg">
            <div>
              <p className="font-display tabular-nums text-xl sm:text-2xl font-bold tracking-tight text-gray-950">
                Od r. 2008
              </p>
              <p className="text-xs text-gray-950/80 font-medium mt-0.5">Pôsobenie na trhu</p>
            </div>
            <div>
              <p className="font-display tabular-nums text-xl sm:text-2xl font-bold tracking-tight text-gray-950">
                do 1000 V
              </p>
              <p className="text-xs text-gray-950/80 font-medium mt-0.5">Revízie &amp; elektropráce</p>
            </div>
            <div>
              <p className="font-display text-xl sm:text-2xl font-bold tracking-tight text-gray-950">
                FTV &amp; Smart
              </p>
              <p className="text-xs text-gray-950/80 font-medium mt-0.5">Moderné technológie</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
