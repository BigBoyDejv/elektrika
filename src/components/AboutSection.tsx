import React from 'react';
import { COMPANY_INFO } from '../data/siteData';

export const AboutSection: React.FC = () => {
  return (
    <section
      className="py-20 lg:py-28 bg-white border-b border-stone-200"
      id="o-nas"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Clean Documentary Photo */}
          <div className="lg:col-span-5">
            <div className="rounded-lg overflow-hidden border border-stone-200 bg-stone-100">
              <img
                alt="Otvorená rozvodná skriňa – precízna montáž elektrikárom"
                className="w-full h-[420px] sm:h-[480px] object-cover"
                decoding="async"
                loading="lazy"
                src={COMPANY_INFO.aboutImageUrl}
              />
            </div>
          </div>

          {/* Right Column: Grounded Editorial Copy */}
          <div className="lg:col-span-7">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-950 tracking-tight leading-[1.15] mb-6 max-w-2xl">
              Poctivá elektroinštalácia pre domy, penzióny aj priemysel pod Tatrami.
            </h2>

            <div className="space-y-4 text-gray-600 leading-relaxed text-[15px] sm:text-base max-w-2xl mb-8">
              <p>
                Od roku 2008 realizujeme silnoprúdové a slaboprúdové rozvody pre novostavby
                rodinných domov, rekonštrukcie bytov, apartmánové domy vo Vysokých Tatrách aj
                firemné a výrobné objekty. Prácu odovzdávame načas, prehľadne zapojenú a pripravenú
                na kolaudáciu.
              </p>
              <p>
                Každú zákazku robíme podľa projektovej dokumentácie a platných noriem STN — od
                prípojky, rozvádzača a bleskozvodu až po fotovoltiku, zabezpečenie a záverečnú
                revíznu správu.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                className="inline-flex items-center justify-center px-6 py-3 min-h-[44px] bg-gray-950 hover:bg-gray-800 text-white text-sm font-semibold rounded-lg transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#eab334] focus-visible:ring-offset-2"
                href="#realizacie"
              >
                Pozrieť realizácie
              </a>
              <a
                className="inline-flex items-center justify-center px-6 py-3 min-h-[44px] bg-white hover:bg-stone-50 text-gray-900 text-sm font-semibold rounded-lg border border-stone-300 hover:border-gray-900 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#eab334] focus-visible:ring-offset-2"
                href="#kontakt"
              >
                Kontaktovať priamo
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
