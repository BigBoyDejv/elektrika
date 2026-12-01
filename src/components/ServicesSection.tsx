import React, { useState } from 'react';
import {
  DemandOption,
  SERVICE_FILTERS,
  SERVICES,
  ServiceCategory,
  ServiceItem,
} from '../data/siteData';
import { ScrollReveal } from './ScrollReveal';

interface ServicesSectionProps {
  onSelectServiceForDemand: (demandType: DemandOption) => void;
}

const renderServiceIcon = (iconKey: ServiceItem['iconKey']) => {
  switch (iconKey) {
    case 'building':
      return (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
          />
        </svg>
      );
    case 'sun':
      return (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
          />
        </svg>
      );
    case 'home':
      return (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
          />
        </svg>
      );
    case 'camera':
      return (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
          />
        </svg>
      );
    case 'shield':
      return (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
          />
        </svg>
      );
    case 'document':
      return (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
          />
        </svg>
      );
    case 'switchboard':
      return (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
          />
        </svg>
      );
    case 'flame':
      return (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
          />
        </svg>
      );
    case 'bolt':
      return (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            d="M13 10V3L4 14h7v7l9-11h-7z"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
          />
        </svg>
      );
  }
};

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onSelectServiceForDemand,
}) => {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('all');
  const [expandedCards, setExpandedCards] = useState<Record<string, boolean>>({});

  const toggleDetail = (id: string) => {
    setExpandedCards((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const filteredServices = SERVICES.filter(
    (service) => activeCategory === 'all' || service.categories.includes(activeCategory)
  );

  return (
    <section className="py-20 bg-slate-50 relative overflow-hidden" id="sluzby">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <ScrollReveal variant="blur" className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-black text-gray-900 uppercase tracking-tight mt-1 mb-3">
            Naša ponuka služieb
          </h2>
          <div className="circuit-line w-20 h-1 bg-[#eab334] rounded-full mx-auto mb-4 shadow-[0_0_10px_rgba(234,179,52,0.6)]" />
          <p className="text-sm sm:text-base text-gray-600 mb-8">
            Realizujeme komplexné elektroinštalácie v priemyselných závodoch, novostavbách,
            bytových domoch a pri náročných infraštruktúrnych projektoch po celom Slovensku.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2" role="group" aria-label="Filter kategórií služieb">
            {SERVICE_FILTERS.map((filter) => {
              const isActive = activeCategory === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveCategory(filter.id)}
                  className={
                    isActive
                      ? 'service-filter-btn px-4 py-2 rounded-full text-xs font-extrabold bg-gray-950 text-white shadow-sm cursor-pointer hover:bg-gray-800 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500'
                      : 'service-filter-btn px-4 py-2 rounded-full text-xs font-bold bg-white text-gray-700 border border-gray-200 hover:border-amber-500 hover:text-gray-950 shadow-sm cursor-pointer transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500'
                  }
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        {/* 6 Card Grid with Staggered Scroll Reveal */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredServices.map((service, index) => {
            const isExpanded = !!expandedCards[service.id];
            const staggerDelay = (index % 3) * 110;
            return (
              <ScrollReveal
                key={`${activeCategory}-${service.id}`}
                variant="blur"
                delayMs={staggerDelay}
                durationMs={750}
                className="h-full"
              >
                <article className="service-card pro-card-hover h-full bg-white rounded-xl shadow-md border border-gray-200 overflow-hidden flex flex-col hover:border-[#eab334] group">
                  <div className="h-48 overflow-hidden bg-gray-100 relative">
                    <img
                      alt={service.imageAlt}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      decoding="async"
                      loading="lazy"
                      src={service.image}
                    />
                    <span className="absolute top-3 right-3 bg-gray-950/80 backdrop-blur-sm text-[#eab334] text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border border-[#eab334]/35">
                      {service.badge}
                    </span>
                  </div>

                  <div className="p-6 relative text-center flex-1 flex flex-col items-center">
                    <div className="electric-icon-glow -mt-12 mb-3 w-12 h-12 rounded-full bg-[#eab334] text-gray-950 flex items-center justify-center shadow-lg font-black">
                      {renderServiceIcon(service.iconKey)}
                    </div>
                    <h3 className="text-base font-bold text-gray-900 mb-2">{service.title}</h3>
                    <p className="text-xs text-gray-500 leading-relaxed mb-4">
                      {service.description}
                    </p>

                    {isExpanded && (
                      <div
                        id={service.id}
                        className="text-left bg-gray-50 border border-gray-200 rounded-lg p-3 text-xs text-gray-600 mb-4 w-full space-y-1.5 animate-fade-in"
                      >
                        {service.details.map((detail) => (
                          <p key={detail} className="font-bold text-gray-900">
                            • {detail}
                          </p>
                        ))}
                      </div>
                    )}

                    <div className="mt-auto flex items-center gap-2 w-full">
                      <button
                        type="button"
                        aria-expanded={isExpanded}
                        aria-controls={service.id}
                        onClick={() => toggleDetail(service.id)}
                        className="flex-1 py-2 px-3 text-xs font-bold text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
                      >
                        {isExpanded ? 'Skryť detail' : 'Zobraziť detail'}
                      </button>
                      <a
                        href="#kariera"
                        aria-label={`Nezáväzne naceniť: ${service.title}`}
                        onClick={() => onSelectServiceForDemand(service.demandType)}
                        className="p-2 bg-[#eab334] hover:bg-[#f5c042] text-gray-950 rounded-lg transition-colors cursor-pointer shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#eab334]"
                        title="Nezáväzne naceniť"
                      >
                        <svg
                          aria-hidden="true"
                          className="w-4 h-4"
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
                    </div>
                  </div>
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
