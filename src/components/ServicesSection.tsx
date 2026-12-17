import React, { useRef, useState } from 'react';
import { DemandOption, SERVICES } from '../data/siteData';

interface ServicesSectionProps {
  onSelectServiceForDemand: (demandType: DemandOption) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onSelectServiceForDemand,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);

  const total = SERVICES.length;
  const currentService = SERVICES[currentIndex];

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % total);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(diff) > 45) {
      if (diff < 0) handleNext();
      else handlePrev();
    }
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
    <section className="py-20 lg:py-24 bg-[#f7f7f5] border-b border-stone-200" id="sluzby">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Clean Heading */}
        <div className="max-w-xl mb-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-950 tracking-tight mb-2">
            Služby, ktoré robíme denne
          </h2>
          <p className="text-[15px] text-gray-600 leading-relaxed">
            Od kabeláže novostavby cez fotovoltiku a kamery až po kolaudačnú revíziu.
          </p>
        </div>

        {/* Single-Slide Horizontal Infinite Carousel (Fixed Height on Mobile & Desktop) */}
        <div
          role="region"
          aria-roledescription="carousel"
          aria-label="Prehľad služieb"
          tabIndex={0}
          onKeyDown={handleKeyDown}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="bg-white rounded-2xl border border-black/[0.08] overflow-hidden shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#eab334]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 lg:h-[480px]">
            {/* Left: Fixed-Size Stacked Image Crossfade */}
            <div className="lg:col-span-6 relative bg-stone-100 h-[180px] sm:h-[260px] lg:h-full overflow-hidden">
              {SERVICES.map((service) => {
                const isVisible = service.id === currentService.id;
                return (
                  <img
                    key={service.id}
                    alt={isVisible ? service.imageAlt : ''}
                    aria-hidden={!isVisible}
                    className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-300 ease-out ${
                      isVisible ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
                    }`}
                    decoding="async"
                    src={service.image}
                  />
                );
              })}
            </div>

            {/* Right: Strict Fixed-Height Content (Zero Jump on Mobile & Desktop) */}
            <div className="lg:col-span-6 p-4 sm:p-6 lg:p-8 flex flex-col justify-between h-[360px] sm:h-[340px] lg:h-full">
              <div className="overflow-hidden">
                <p className="text-[11px] sm:text-xs font-semibold text-[#9a6b06] mb-1 sm:mb-2">
                  {currentService.badge}
                </p>

                <h3 className="text-lg sm:text-2xl font-bold text-gray-950 tracking-tight leading-snug mb-1.5 sm:mb-2.5">
                  {currentService.title}
                </h3>

                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-3 sm:mb-4">
                  {currentService.description}
                </p>

                <ul className="space-y-1 sm:space-y-1.5 text-xs sm:text-sm text-gray-700 pt-2.5 sm:pt-3.5 border-t border-black/[0.06]">
                  {currentService.details.map((detail) => (
                    <li key={detail} className="flex items-start gap-2">
                      <span
                        aria-hidden="true"
                        className="w-1.5 h-1.5 rounded-full bg-[#eab334] mt-1.5 sm:mt-2 flex-shrink-0"
                      />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action + Infinite Prev/Next Controls */}
              <div className="flex items-center justify-between gap-3 pt-3 sm:pt-4 mt-2 sm:mt-4 border-t border-black/[0.06] flex-shrink-0">
                <a
                  href="#dopyt"
                  onClick={() => onSelectServiceForDemand(currentService.demandType)}
                  className="inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 min-h-[42px] sm:min-h-[44px] bg-gray-950 hover:bg-gray-800 text-white text-xs sm:text-sm font-semibold rounded-lg transition-colors group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#eab334] focus-visible:ring-offset-2"
                >
                  <span>Vyžiadať cenovú ponuku</span>
                  <svg
                    aria-hidden="true"
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="M14 5l7 7m0 0l-7 7m7-7H3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                    />
                  </svg>
                </a>

                <div className="flex items-center gap-1.5 sm:gap-2 flex-shrink-0">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Predchádzajúca služba"
                    className="w-10 h-10 sm:w-11 sm:h-11 rounded-lg bg-[#f7f7f5] border border-stone-300 text-gray-900 hover:bg-gray-950 hover:text-white hover:border-gray-950 active:scale-95 flex items-center justify-center transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#eab334]"
                  >
                    <svg
                      aria-hidden="true"
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M15 19l-7-7 7-7"
                      />
                    </svg>
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Ďalšia služba"
                    className="w-10 h-10 sm:w-11 sm:h-11 rounded-lg bg-[#f7f7f5] border border-stone-300 text-gray-900 hover:bg-gray-950 hover:text-white hover:border-gray-950 active:scale-95 flex items-center justify-center transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#eab334]"
                  >
                    <svg
                      aria-hidden="true"
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Direct-Jump Service Tabs */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
          {SERVICES.map((service, idx) => {
            const isActive = idx === currentIndex;
            return (
              <button
                key={service.id}
                type="button"
                onClick={() => setCurrentIndex(idx)}
                aria-label={`Zobraziť službu: ${service.badge}`}
                aria-current={isActive ? 'true' : undefined}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#eab334] ${
                  isActive
                    ? 'bg-gray-950 text-white font-semibold'
                    : 'text-gray-600 hover:text-gray-950 hover:bg-stone-200/70'
                }`}
              >
                {service.badge}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
