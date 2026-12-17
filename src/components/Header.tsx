import React, { useEffect, useRef, useState } from 'react';
import { COMPANY_INFO } from '../data/siteData';
import { BrandLogo } from './BrandLogo';

const NAV_ITEMS = [
  { href: '#domov', id: 'domov', label: 'Domov' },
  { href: '#o-nas', id: 'o-nas', label: 'O nás' },
  { href: '#sluzby', id: 'sluzby', label: 'Služby' },
  { href: '#realizacie', id: 'realizacie', label: 'Realizácie' },
  { href: '#dopyt', id: 'dopyt', label: 'Dopyt' },
];

const SECTION_IDS = [...NAV_ITEMS.map((i) => i.id), 'kontakt'];

export const Header: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('domov');
  const progressBarRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let rafId: number | null = null;

    const updateOnScroll = () => {
      rafId = null;
      const scrollY = window.scrollY;
      setScrolled((prev) => {
        const next = scrollY > 24;
        return prev === next ? prev : next;
      });

      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const ratio = docHeight > 0 ? Math.min(Math.max(scrollY / docHeight, 0), 1) : 0;
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${ratio})`;
      }

      let closestId = 'domov';
      let closestDist = Infinity;
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const dist = Math.abs(el.getBoundingClientRect().top - 140);
        if (dist < closestDist) {
          closestDist = dist;
          closestId = id;
        }
      }
      if (closestDist < window.innerHeight) {
        setActiveSection((prev) => (prev === closestId ? prev : closestId));
      }
    };

    const handleScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateOnScroll);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    updateOnScroll();
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        scrolled
          ? 'bg-[#0a0f1d]/95 backdrop-blur-xl shadow-2xl shadow-black/50 border-b border-white/10'
          : 'bg-[#0d121f]/95 backdrop-blur-md border-b border-white/[0.08]'
      }`}
    >
      {/* Scroll Progress Bar */}
      <div aria-hidden="true" className="absolute top-0 left-0 right-0 h-[3px] bg-transparent overflow-hidden">
        <div
          ref={progressBarRef}
          className="h-full w-full origin-left bg-[#eab334] shadow-[0_0_10px_rgba(234,179,52,0.85)] will-change-transform"
          style={{ transform: 'scaleX(0)' }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Left: EL-MIK ELEKTRO Logo */}
          <a
            aria-label="Domovská stránka EL-MIK ELEKTRO"
            className="flex items-center group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#eab334] rounded-lg p-1 transition-all"
            href="#domov"
          >
            <div className="h-12 w-auto flex items-center transition-transform group-hover:scale-105 duration-200">
              <BrandLogo />
            </div>
          </a>

          {/* Right: Clean Bold Text Links + Prominent Kontakt Button */}
          <div className="flex items-center gap-8">
            <nav
              aria-label="Hlavná navigácia"
              className="hidden lg:flex items-center gap-7"
            >
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    aria-current={isActive ? 'location' : undefined}
                    className={`group relative py-2 text-[15px] font-bold tracking-wide transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#eab334] rounded ${
                      isActive ? 'text-[#eab334]' : 'text-white hover:text-[#eab334]'
                    }`}
                  >
                    {item.label}
                    <span
                      className={`absolute left-0 right-0 bottom-0 h-[2px] bg-[#eab334] rounded-full transition-transform duration-300 origin-left ${
                        isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                      }`}
                    />
                  </a>
                );
              })}
            </nav>

            <div className="flex items-center gap-3">
              <a
                href={COMPANY_INFO.phoneHref}
                className="hidden xl:inline-flex items-center gap-2 px-3 py-2 text-sm font-mono tabular-nums font-semibold text-gray-200 hover:text-[#eab334] rounded-lg transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#eab334]"
                aria-label={`Zavolať ${COMPANY_INFO.phoneDisplay}`}
              >
                <svg
                  aria-hidden="true"
                  className="w-4 h-4 text-[#eab334] flex-shrink-0"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span>{COMPANY_INFO.phoneShort}</span>
              </a>

              <a
                aria-label="Kontaktovať EL-Mik elektro"
                className="hidden lg:inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] text-sm font-bold text-gray-950 bg-[#eab334] hover:bg-[#f5c042] active:scale-[0.98] rounded-lg transition-colors shadow-md cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#eab334]"
                href="#kontakt"
              >
                <svg
                  aria-hidden="true"
                  className="w-4 h-4 flex-shrink-0 text-gray-950"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.1"
                  viewBox="0 0 24 24"
                >
                  <rect x="3" y="4" width="16" height="16" rx="2" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M16 2v4M8 2v4M3 10h16" strokeLinecap="round" strokeLinejoin="round" />
                  <circle cx="17" cy="17" r="4" fill="#eab334" stroke="currentColor" strokeWidth="2" />
                  <path d="M17 15.5v1.7l1.1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span>Kontakt</span>
              </a>

              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-label={mobileMenuOpen ? 'Zavrieť mobilné menu' : 'Otvoriť mobilné menu'}
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-nav"
                className="lg:hidden relative w-11 h-11 rounded-lg text-gray-300 hover:text-white hover:bg-white/10 flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#eab334]"
              >
                <svg
                  aria-hidden="true"
                  className={`w-6 h-6 absolute transition-all duration-200 ${
                    mobileMenuOpen ? 'opacity-0 scale-75 blur-[2px]' : 'opacity-100 scale-100 blur-0'
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
                <svg
                  aria-hidden="true"
                  className={`w-6 h-6 absolute transition-all duration-200 ${
                    mobileMenuOpen ? 'opacity-100 scale-100 blur-0' : 'opacity-0 scale-75 blur-[2px]'
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav
            id="mobile-nav"
            aria-label="Mobilná navigácia"
            className="lg:hidden py-4 border-t border-gray-800 flex flex-col space-y-1 animate-fade-in"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2.5 text-sm font-bold text-white hover:text-[#eab334] hover:bg-white/5 rounded-lg transition-colors"
              >
                {item.label}
              </a>
            ))}
            <a
              href={COMPANY_INFO.phoneHref}
              className="mt-2 px-4 py-3 text-sm font-mono tabular-nums font-bold text-[#eab334] bg-white/[0.06] hover:bg-white/10 rounded-lg flex items-center justify-center gap-2 transition-colors"
            >
              <span>Zavolať: {COMPANY_INFO.phoneDisplay}</span>
            </a>
            <a
              href="#kontakt"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-2 px-4 py-3 text-sm font-bold text-gray-950 bg-[#eab334] hover:bg-[#f5c042] rounded-lg flex items-center justify-center gap-2 shadow-md transition-colors"
            >
              <svg
                className="w-4 h-4 flex-shrink-0 text-gray-950"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.1"
                viewBox="0 0 24 24"
              >
                <rect x="3" y="4" width="16" height="16" rx="2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M16 2v4M8 2v4M3 10h16" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="17" cy="17" r="4" fill="#eab334" stroke="currentColor" strokeWidth="2" />
                <path d="M17 15.5v1.7l1.1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span>Kontakt</span>
            </a>
          </nav>
        )}
      </div>
    </header>
  );
};
