import React, { useState } from 'react';
import {
  COMPANY_INFO,
  LOCATIONS,
  LocationItem,
  REALIZED_PROJECTS,
} from '../data/siteData';

export const ProjectsSection: React.FC = () => {
  return (
    <section
      className="py-20 lg:py-28 bg-[#0f141e] text-white border-b border-white/10"
      id="realizacie"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left: Grounded Project Reference Ledger */}
          <div className="lg:col-span-7">
            <p className="text-sm font-semibold text-[#eab334] mb-3">
              Ukážky z praxe
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-4">
              Zrealizované zákazky a referencie
            </h2>
            <p className="text-[15px] text-gray-400 leading-relaxed mb-8 max-w-2xl">
              Za našu prácu hovoria stovky odovzdaných domov, penziónov a prevádzok pod Tatrami a
              na Spiši. Každý rozvádzač odovzdávame prehľadne popísaný a zrevidovaný.
            </p>

            <ul className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {REALIZED_PROJECTS.map((project) => (
                <li
                  key={project.title}
                  className="py-5 flex items-start gap-4"
                >
                  <span
                    aria-hidden="true"
                    className="w-2 h-2 rounded-full bg-[#eab334] mt-2 flex-shrink-0"
                  />
                  <div>
                    <h3 className="text-base font-semibold text-white leading-snug">
                      {project.title}
                    </h3>
                    <p className="text-sm text-gray-400 leading-relaxed mt-1">
                      {project.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: Documentary Switchboard Photo (Dark Mode Depth) */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="rounded-2xl overflow-hidden border border-white/10 bg-[#151c2a] shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_20px_40px_-20px_rgba(0,0,0,0.6)]">
              <img
                alt="Dokončený rozvádzač s prehľadne viazanými káblovými zväzkami"
                className="w-full h-[380px] sm:h-[440px] object-cover"
                decoding="async"
                loading="lazy"
                src={COMPANY_INFO.projectsMainUrl}
              />
              <div className="p-5 bg-[#151c2a] border-t border-white/[0.08]">
                <p className="font-mono text-xs text-[#eab334] mb-1">
                  STN 33 2000-6 &bull; STN EN 61439
                </p>
                <p className="text-sm text-gray-200 leading-relaxed">
                  Precízne viazané káblové zväzky, čitateľná legenda obvodov a certifikované
                  istenie pripravené na revíziu.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const BRAND_SPECS: { name: string; usage: string }[] = [
  {
    name: 'Hager',
    usage: 'Domové a priemyselné rozvádzače, modulárne prístroje',
  },
  {
    name: 'Schneider Electric',
    usage: 'Ističe, prúdové chrániče a priemyselné spínanie',
  },
  {
    name: 'Legrand',
    usage: 'Vypínače, zásuvky, dátové a slaboprúdové prvky',
  },
  {
    name: 'Eaton',
    usage: 'Ochrana obvodov, prepäťové ochrany a stýkače',
  },
  {
    name: 'OBO Bettermann',
    usage: 'Káblové žľaby, nosné trasy a bleskozvodový materiál',
  },
  {
    name: 'Schrack Technik',
    usage: 'Rozvádzačové skrine, káblové príslušenstvo a priemyselné komponenty',
  },
];

export const BrandsSection: React.FC = () => {
  return (
    <section className="py-16 lg:py-20 bg-white border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-4">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-950 tracking-tight mb-3">
              Materiál, za ktorým si stojíme
            </h2>
            <p className="text-sm sm:text-[15px] text-gray-600 leading-relaxed">
              Do rozvádzačov a stien montujeme len osvedčené komponenty s atestom pre SR a plnou
              zárukou výrobcu. Šetriť na ističoch alebo kábloch sa pri elektrine nevypláca.
            </p>
          </div>

          <div className="lg:col-span-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-black/[0.08] rounded-xl overflow-hidden">
              {BRAND_SPECS.map((brand) => (
                <div
                  key={brand.name}
                  className="p-5 border-r border-b border-black/[0.08] bg-white"
                >
                  <h3 className="font-bold text-base text-gray-950 mb-1">{brand.name}</h3>
                  <p className="text-xs sm:text-[13px] text-gray-600 leading-relaxed">
                    {brand.usage}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export const RegionsSection: React.FC = () => {
  const [selectedLoc, setSelectedLoc] = useState<LocationItem>(LOCATIONS[0]);

  return (
    <section className="py-16 lg:py-20 bg-[#f7f7f5] border-b border-stone-200" id="lokality">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: Regional Summary & Selected Town Detail */}
          <div className="lg:col-span-5">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-950 tracking-tight mb-3">
              Kde pôsobíme najčastejšie
            </h2>
            <p className="text-sm sm:text-[15px] text-gray-600 leading-relaxed mb-6">
              Denne jazdíme po okresoch Kežmarok, Poprad, Vysoké Tatry a Stará Ľubovňa — pri
              väčších projektoch po celom Slovensku.
            </p>

            <div
              id="location-eta-card"
              role="status"
              aria-live="polite"
              className="p-5 rounded-xl bg-white border border-black/[0.08]"
            >
              <h3 className="font-bold text-base text-gray-950 mb-1.5">{selectedLoc.city}</h3>
              <p id="location-eta-text" className="text-sm text-gray-600 leading-relaxed">
                {selectedLoc.note}
              </p>
            </div>
          </div>

          {/* Right: Clean Clickable Town List */}
          <div className="lg:col-span-7">
            <div
              className="grid grid-cols-2 sm:grid-cols-3 gap-2.5"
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
                        ? 'px-4 py-3 min-h-[44px] text-left bg-gray-950 text-white border border-gray-950 font-semibold text-xs sm:text-sm rounded-lg cursor-pointer transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#eab334]'
                        : 'px-4 py-3 min-h-[44px] text-left bg-white text-gray-800 font-medium text-xs sm:text-sm rounded-lg border border-black/[0.08] hover:border-gray-900 hover:text-gray-950 cursor-pointer transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#eab334]'
                    }
                  >
                    {loc.city}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const PROCESS_STEPS: { step: string; title: string; text: string }[] = [
  {
    step: '01',
    title: 'Obhliadka a konzultácia',
    text: 'Prejdeme si vašu stavbu alebo projektovú dokumentáciu a navrhneme najvhodnejšie technické riešenie.',
  },
  {
    step: '02',
    title: 'Presná cenová ponuka',
    text: 'Pripravíme jasný rozpočet materiálu, práce a záväzný termín realizácie bez skrytých položiek.',
  },
  {
    step: '03',
    title: 'Odborná realizácia',
    text: 'Práce vykonáme podľa platných noriem STN s dôrazom na čisté zapojenie rozvádzača a prehľadné označenie.',
  },
  {
    step: '04',
    title: 'Revízia a odovzdanie',
    text: 'Vykonáme všetky merania, odovzdáme revíznu správu potrebnú ku kolaudácii a zaškolíme obsluhu.',
  },
];

export const ProcessSection: React.FC = () => {
  return (
    <section className="py-16 lg:py-20 bg-white border-b border-black/[0.08]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-xl mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-950 tracking-tight mb-2">
            Ako prebieha spolupráca
          </h2>
          <p className="text-sm sm:text-[15px] text-gray-600 leading-relaxed">
            Štyri jasné kroky od prvého telefonátu až po hotovú a zrevidovanú elektroinštaláciu.
          </p>
        </div>

        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PROCESS_STEPS.map((item) => (
            <li
              key={item.step}
              className="p-6 rounded-xl bg-[#f7f7f5] border border-black/[0.08] flex flex-col"
            >
              <span className="font-mono tabular-nums text-xs font-bold text-[#9a6b06] mb-3">
                {item.step}
              </span>
              <h3 className="text-base font-bold text-gray-950 mb-2">{item.title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{item.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};
