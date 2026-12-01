import React, { useState } from 'react';
import {
  CERTIFIED_BRANDS,
  COMPANY_INFO,
  LOCATIONS,
  LocationItem,
  REALIZED_PROJECTS,
} from '../data/siteData';
import { ScrollReveal } from './ScrollReveal';

export const ProjectsSection: React.FC = () => {
  return (
    <section
      className="py-24 bg-[#111827] text-white relative overflow-hidden"
      id="realizacie"
    >
      {/* Top Angled Transition from Slate-50 */}
      <svg
        aria-hidden="true"
        className="absolute top-0 left-0 right-0 w-full h-10 z-20 pointer-events-none"
        preserveAspectRatio="none"
        viewBox="0 0 1440 50"
      >
        <polygon fill="#f8fafc" points="0,0 1440,0 1440,50" />
      </svg>

      {/* Visual background accent */}
      <div className="absolute inset-0 opacity-15 mix-blend-color-dodge pointer-events-none">
        <img
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover"
          decoding="async"
          loading="lazy"
          src={COMPANY_INFO.projectsBgUrl}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left: Project Listing with Red Checkmarks */}
          <div className="lg:col-span-6">
            <ScrollReveal variant="left">
              <div className="flex items-center gap-2 mb-2 text-[#eab334]">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                  />
                </svg>
                <span className="text-xs font-bold uppercase tracking-wider">
                  Overené realizácie
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold uppercase tracking-tight mb-8">
                Zrealizované projekty &amp; referencie
              </h2>
            </ScrollReveal>

            <ul className="space-y-4 text-xs sm:text-sm text-gray-300">
              {REALIZED_PROJECTS.map((project, index) => (
                <ScrollReveal
                  key={project.title}
                  variant="left"
                  delayMs={index * 100}
                  durationMs={680}
                >
                  <li className="flex items-start gap-3 bg-gray-900/60 hover:bg-gray-900/90 p-3.5 rounded border border-gray-800 hover:border-[#eab334]/50 transition-all duration-300 hover:translate-x-2">
                    <span className="text-[#eab334] flex-shrink-0 mt-0.5">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                        <path
                          clipRule="evenodd"
                          d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                          fillRule="evenodd"
                        />
                      </svg>
                    </span>
                    <div>
                      <strong className="text-white font-semibold">{project.title}</strong>
                      <p className="text-xs text-gray-400 mt-0.5">{project.description}</p>
                    </div>
                  </li>
                </ScrollReveal>
              ))}
            </ul>
          </div>

          {/* Right: Professional Technical Imagery */}
          <div className="lg:col-span-6">
            <ScrollReveal variant="right" delayMs={150} durationMs={850}>
              <div className="relative rounded-lg overflow-hidden border-2 border-gray-700 shadow-2xl group">
                <img
                  alt="Dokončený priemyselný rozvádzač"
                  className="w-full h-[450px] object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  decoding="async"
                  loading="lazy"
                  src={COMPANY_INFO.projectsMainUrl}
                />
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/90 to-transparent p-6">
                  <p className="text-xs font-bold text-amber-400 uppercase tracking-wider mb-1">
                    Kvalita garantovaná STN
                  </p>
                  <p className="text-white font-semibold text-sm">
                    Precízne viazané káblové zväzky, prehľadné označenie obvodov a certifikované
                    istenie.
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
};

const BRAND_TRACK = [
  ...CERTIFIED_BRANDS,
  'STN 33 2000-6',
  'VYHL. 508/2009 Z.Z.',
];

export const BrandsSection: React.FC = () => {
  return (
    <section className="py-16 bg-white border-b border-gray-200 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal variant="up" className="text-center max-w-xl mx-auto mb-10">
          <div className="w-10 h-10 mx-auto mb-2 text-[#eab334] flex items-center justify-center">
            <svg aria-hidden="true" className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
              />
            </svg>
          </div>
          <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">
            Overení výrobcovia &amp; štandardy
          </p>
          <h2 className="text-xl sm:text-2xl font-black text-gray-900 uppercase">
            Certifikované komponenty
          </h2>
          <div className="w-12 h-1 bg-[#eab334] rounded-full mx-auto mt-2" />
        </ScrollReveal>

        {/* Contained Seamless Infinite Marquee (max-w-5xl so it's not overly wide) */}
        <div className="relative max-w-5xl mx-auto overflow-hidden py-5 bg-slate-50/90 rounded-2xl border border-gray-200/90">
          <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-slate-50 to-transparent z-10" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-slate-50 to-transparent z-10" />

          <div className="animate-marquee flex">
            <div className="flex shrink-0 items-center gap-5 pr-5">
              {BRAND_TRACK.map((brand, idx) => (
                <div
                  key={`track1-${brand}-${idx}`}
                  className="flex-shrink-0 px-7 py-3.5 rounded-xl border border-gray-200 bg-white font-black text-sm text-gray-700 tracking-wider hover:border-[#eab334] hover:text-[#b58310] hover:-translate-y-0.5 transition-all shadow-sm cursor-default"
                >
                  {brand}
                </div>
              ))}
            </div>
            <div className="flex shrink-0 items-center gap-5 pr-5" aria-hidden="true">
              {BRAND_TRACK.map((brand, idx) => (
                <div
                  key={`track2-${brand}-${idx}`}
                  className="flex-shrink-0 px-7 py-3.5 rounded-xl border border-gray-200 bg-white font-black text-sm text-gray-700 tracking-wider hover:border-[#eab334] hover:text-[#b58310] hover:-translate-y-0.5 transition-all shadow-sm cursor-default"
                >
                  {brand}
                </div>
              ))}
            </div>
          </div>
        </div>

        <ScrollReveal variant="up" delayMs={200}>
          <div className="mt-8 p-4 bg-[#eab334]/10 rounded-xl border border-[#eab334]/35 max-w-3xl mx-auto text-center">
            <p className="text-xs text-gray-800 font-medium">
              <strong className="font-bold text-[#a6760c]">Záruka a bezpečnosť:</strong> Používame
              výhradne originálne komponenty spĺňajúce prísne STN/EN normy so zárukou výrobcu a
              atestom pre Slovenskú republiku.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export const RegionsSection: React.FC = () => {
  const [selectedLoc, setSelectedLoc] = useState<LocationItem>(LOCATIONS[0]);

  return (
    <section className="py-16 bg-slate-50 border-b border-gray-200" id="lokality">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <ScrollReveal variant="up">
          <p className="text-xs font-bold text-[#c8931a] uppercase tracking-wider mb-1">
            Pôsobenie firmy
          </p>
          <h2 className="text-2xl sm:text-3xl font-black text-gray-900 uppercase mb-2">
            Lokality v regióne Tatier a Spiša
          </h2>
          <p className="text-sm text-gray-600 max-w-2xl mx-auto mb-6">
            Sídlo máme v Spišskej Belej, no flexibilne vyrážame na zákazky a priemyselné montáže po
            celom východnom a strednom Slovensku. Kliknite na mesto pre informácie o lokalite:
          </p>
        </ScrollReveal>

        {/* Interactive ETA notification banner */}
        <ScrollReveal variant="zoom" delayMs={100}>
          <div
            key={selectedLoc.city}
            id="location-eta-card"
            role="status"
            aria-live="polite"
            className="animate-fade-in mb-6 inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-[#eab334] text-gray-950 font-bold text-xs shadow-lg transition-all"
          >
            <svg
              aria-hidden="true"
              className="w-4 h-4 flex-shrink-0 animate-pulse"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
              />
              <path
                d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
              />
            </svg>
            <span id="location-eta-text">
              {selectedLoc.city} ({selectedLoc.eta}) – {selectedLoc.note}
            </span>
          </div>
        </ScrollReveal>

        {/* Location Badges with click triggers */}
        <ScrollReveal variant="up" delayMs={180}>
          <div
            className="flex flex-wrap justify-center gap-2 max-w-4xl mx-auto"
            id="location-pills"
            role="group"
            aria-label="Výber lokality"
          >
            {LOCATIONS.map((loc) => {
              const isSelected = selectedLoc.city === loc.city;
              return (
                <button
                  key={loc.city}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setSelectedLoc(loc)}
                  className={
                    isSelected
                      ? 'location-btn px-4 py-2 bg-gray-950 text-[#eab334] border-2 border-[#eab334] font-extrabold text-xs rounded-full shadow-md cursor-pointer transition-all hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#eab334]'
                      : 'location-btn px-4 py-2 bg-white text-gray-800 font-semibold text-xs rounded-full border border-gray-200 shadow-sm hover:border-[#eab334] hover:text-gray-950 cursor-pointer transition-all hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#eab334]'
                  }
                >
                  {loc.city}
                </button>
              );
            })}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
