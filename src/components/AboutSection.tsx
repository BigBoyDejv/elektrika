import React from 'react';
import { COMPANY_INFO } from '../data/siteData';
import { ScrollReveal } from './ScrollReveal';

export const AboutSection: React.FC = () => {
  return (
    <section
      className="py-20 lg:py-28 bg-white border-b border-gray-200 relative overflow-hidden"
      id="o-nas"
    >
      <div className="absolute inset-0 bg-tech-grid opacity-50 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Image with Overlapping Floating Badges */}
          <div className="lg:col-span-6 relative">
            <ScrollReveal variant="left" durationMs={850}>
              <div className="relative rounded-lg overflow-hidden shadow-2xl border border-gray-100 bg-gray-100 max-w-lg mx-auto group">
                <img
                  alt="Otvorená rozvodná skriňa - montáž elektrikárom"
                  className="w-full h-[460px] object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  decoding="async"
                  loading="lazy"
                  src={COMPANY_INFO.aboutImageUrl}
                />
                {/* Top Right Floating Card (Badge 1) */}
                <div className="animate-float-slow absolute -top-3 sm:top-6 right-2 sm:-right-4 bg-white p-4 rounded-lg shadow-xl border border-gray-100 flex items-center gap-3">
                  <div className="w-10 h-10 rounded bg-[#eab334]/20 flex items-center justify-center text-[#b58310]">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                      />
                    </svg>
                  </div>
                  <div>
                    <p className="text-base font-extrabold text-[#b58310] leading-none">
                      Licencia SBS
                    </p>
                    <p className="text-xs font-semibold text-gray-700 leading-tight mt-0.5">
                      Kamery &amp; Alarmy
                    </p>
                  </div>
                </div>
                {/* Bottom Left Floating Card (Badge 2) */}
                <div className="animate-float-delayed absolute bottom-6 -left-2 sm:-left-4 bg-white p-4 rounded-lg shadow-xl border border-gray-100 flex items-center gap-3">
                  <div className="w-10 h-10 rounded bg-[#eab334]/20 flex items-center justify-center text-[#b58310]">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                      />
                    </svg>
                  </div>
                  <div>
                    <p className="text-base font-extrabold text-gray-900 leading-none">
                      Od roku 2008
                    </p>
                    <p className="text-xs font-semibold text-gray-600 leading-tight mt-0.5">
                      Elektroinštalácie &amp; FTV
                    </p>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Right Column: Text & Contact Link */}
          <div className="lg:col-span-6">
            <ScrollReveal variant="right" delayMs={100}>
              <p className="text-xs font-bold uppercase tracking-wider text-[#c8931a] mb-2">
                {COMPANY_INFO.name} | Spišská Belá
              </p>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-gray-900 leading-tight mb-6">
                Špecializujeme sa na realizáciu prác elektrických a priemyselných v regióne Tatier
                a celého Slovenska.
              </h2>
            </ScrollReveal>

            <ScrollReveal variant="up" delayMs={220}>
              <p className="text-gray-600 leading-relaxed mb-4 text-sm sm:text-base">
                Obsluhujeme rodinné domy, bytové objekty, administratívne priestory aj výrobné a
                priemyselné haly. Pod vedením Mariána Miklasa disponujeme kvalifikovaným a
                certifikovaným tímom skúsených elektrikárov.
              </p>
              <p className="text-gray-600 leading-relaxed mb-8 text-sm sm:text-base">
                Realizujeme zákazky termínovo, podľa projektovej dokumentácie a striktne v súlade
                so slovenskými a európskymi technickými normami (STN). Sme stabilným a spoľahlivým
                partnerom pre generálnych dodávateľov stavieb aj súkromných investorov.
              </p>
            </ScrollReveal>

            <ScrollReveal variant="up" delayMs={340}>
              <div className="flex flex-wrap items-center gap-4">
                <a
                  className="btn-shimmer px-6 py-3 bg-brand-dark hover:bg-gray-800 text-white text-xs font-bold uppercase tracking-wider rounded transition-all duration-300 shadow hover:shadow-lg hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#eab334]"
                  href="#realizacie"
                >
                  Naše realizácie
                </a>
                <a
                  className="px-6 py-3 bg-[#eab334]/15 hover:bg-[#eab334] text-gray-900 text-xs font-bold uppercase tracking-wider rounded border border-[#eab334]/40 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#eab334]"
                  href="#kontakt"
                >
                  Kontaktovať nás
                </a>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
};
