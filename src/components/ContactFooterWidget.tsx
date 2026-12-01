import React, { useState } from 'react';
import { COMPANY_INFO } from '../data/siteData';
import { ScrollReveal } from './ScrollReveal';
import { BrandLogo } from './BrandLogo';

export const ContactSection: React.FC = () => {
  return (
    <section className="py-20 bg-white overflow-hidden" id="kontakt">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Contact Information Block */}
          <div className="lg:col-span-5">
            <ScrollReveal variant="left">
              <p className="text-xs font-bold text-[#c8931a] uppercase tracking-wider mb-1">
                Spojte sa s nami
              </p>
              <h2 className="text-3xl font-black text-gray-900 uppercase tracking-tight mb-6">
                Kontaktné údaje
              </h2>
            </ScrollReveal>

            <div className="space-y-6 text-sm">
              {/* Company Details */}
              <ScrollReveal variant="up" delayMs={100}>
                <div className="pro-card-hover p-4 rounded-lg bg-gray-50 border border-gray-200">
                  <h3 className="font-extrabold text-base text-gray-900 mb-1">
                    {COMPANY_INFO.name}
                  </h3>
                  <p className="text-gray-600 font-medium">
                    {COMPANY_INFO.owner} – konateľ a hlavný elektrikár
                  </p>
                  <p className="text-xs text-gray-500 mt-2">
                    IČO: {COMPANY_INFO.ico} ({COMPANY_INFO.name})
                  </p>
                  <p className="text-xs text-gray-500">Zápis v Obchodnom registri SR</p>
                </div>
              </ScrollReveal>

              {/* Address */}
              <ScrollReveal variant="up" delayMs={180}>
                <div className="flex items-start gap-4 group">
                  <div className="w-10 h-10 rounded bg-[#eab334]/15 text-[#b58310] group-hover:bg-[#eab334] group-hover:text-gray-950 transition-colors flex items-center justify-center flex-shrink-0">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">Sídlo prevádzky:</h4>
                    <p className="text-gray-600">
                      {COMPANY_INFO.addressStreet}
                      <br />
                      {COMPANY_INFO.addressCity}
                      <br />
                      {COMPANY_INFO.addressCountry}
                    </p>
                  </div>
                </div>
              </ScrollReveal>

              {/* Phone */}
              <ScrollReveal variant="up" delayMs={250}>
                <div className="flex items-start gap-4 group">
                  <div className="w-10 h-10 rounded bg-[#eab334]/15 text-[#b58310] group-hover:bg-[#eab334] group-hover:text-gray-950 transition-colors flex items-center justify-center flex-shrink-0">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                      />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">Telefón:</h4>
                    <a
                      className="text-base font-extrabold text-[#b58310] hover:underline"
                      href={COMPANY_INFO.phoneHref}
                    >
                      {COMPANY_INFO.phoneDisplay}
                    </a>
                    <p className="text-xs text-gray-500">{COMPANY_INFO.workingHours}</p>
                  </div>
                </div>
              </ScrollReveal>

              {/* Email */}
              <ScrollReveal variant="up" delayMs={320}>
                <div className="flex items-start gap-4 group">
                  <div className="w-10 h-10 rounded bg-[#eab334]/15 text-[#b58310] group-hover:bg-[#eab334] group-hover:text-gray-950 transition-colors flex items-center justify-center flex-shrink-0">
                    <svg aria-hidden="true" className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                      />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">E-mail:</h4>
                    <a
                      className="text-gray-700 hover:text-[#b58310] font-medium"
                      href={`mailto:${COMPANY_INFO.email}`}
                    >
                      {COMPANY_INFO.email}
                    </a>
                  </div>
                </div>
              </ScrollReveal>

              {/* Facebook */}
              <ScrollReveal variant="up" delayMs={380}>
                <div className="flex items-start gap-4 group">
                  <div className="w-10 h-10 rounded bg-[#eab334]/15 text-[#b58310] group-hover:bg-[#eab334] group-hover:text-gray-950 transition-colors flex items-center justify-center flex-shrink-0">
                    <svg aria-hidden="true" className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">Facebook:</h4>
                    <a
                      className="text-gray-700 hover:text-[#b58310] font-medium hover:underline inline-flex items-center gap-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#eab334] rounded"
                      href={COMPANY_INFO.facebookUrl}
                      rel="noopener noreferrer"
                      target="_blank"
                    >
                      <span>EL-Mik elektro na Facebooku</span>
                      <span aria-hidden="true">→</span>
                    </a>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>

          {/* Google Maps Display Embed */}
          <div className="lg:col-span-7">
            <ScrollReveal variant="right" delayMs={150} durationMs={850} className="h-full">
              <div className="w-full h-full min-h-[380px] rounded-lg overflow-hidden border border-gray-200 shadow-md relative bg-gray-100">
                <iframe
                  allowFullScreen
                  className="w-full h-full border-0 absolute inset-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  src="https://maps.google.com/maps?q=Lipov%C3%A1%201293%2F13%2C%20059%2001%20Spi%C5%A1sk%C3%A1%20Bel%C3%A1&t=&z=14&ie=UTF8&iwloc=&output=embed"
                  title="Mapa sídla EL-Mik elektro s.r.o. Spišská Belá"
                />
                <div className="animate-float-slow absolute top-4 left-4 bg-white/95 backdrop-blur-sm p-3 rounded shadow-md border border-gray-200 text-xs hidden sm:block">
                  <p className="font-bold text-gray-900">{COMPANY_INFO.name}</p>
                  <p className="text-gray-600">Lipová 1293/13, Spišská Belá</p>
                  <a
                    className="text-[#b58310] font-semibold hover:underline mt-1 inline-block"
                    href="https://maps.google.com/?q=Lipov%C3%A1+1293%2F13%2C+059+01+Spi%C5%A1sk%C3%A1+Bel%C3%A1"
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    Otvoriť v Mapách Google →
                  </a>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
};

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0a0f1d] text-gray-400 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Col 1: Brand Info */}
          <ScrollReveal variant="up" delayMs={0}>
            <div className="mb-4">
              <BrandLogo />
            </div>
            <p className="text-xs text-gray-300 leading-relaxed mb-4">
              Komplexné priemyselné a občianske elektroinštalácie, revízie do 1000V, káblové trasy
              a automatizácia. Váš overený a certifikovaný partner od roku 2008.
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-gray-800/80 border border-gray-700 text-amber-400 text-xs font-bold">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                />
              </svg>
              <span>Oprávnenie podľa Vyhl. 508/2009 Z.z.</span>
            </div>
          </ScrollReveal>

          {/* Col 2: Services Quicklinks */}
          <ScrollReveal variant="up" delayMs={100}>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-4 border-b border-gray-800 pb-2">
              Naše služby
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a className="hover:text-white transition-colors" href="#sluzby">
                  Elektroinštalácie domov &amp; hál
                </a>
              </li>
              <li>
                <a className="hover:text-white transition-colors" href="#sluzby">
                  Fotovoltika (FTV) na kľúč
                </a>
              </li>
              <li>
                <a className="hover:text-white transition-colors" href="#sluzby">
                  Inteligentná domácnosť (Smart Home)
                </a>
              </li>
              <li>
                <a className="hover:text-white transition-colors" href="#sluzby">
                  Kamerové &amp; Zabezpečovacie systémy
                </a>
              </li>
              <li>
                <a className="hover:text-white transition-colors" href="#sluzby">
                  Odborné revízie (OPaOS) do 1000V
                </a>
              </li>
              <li>
                <a className="hover:text-white transition-colors" href="#sluzby">
                  Bleskozvody &amp; Rozvádzače
                </a>
              </li>
            </ul>
          </ScrollReveal>

          {/* Col 3: Local Coverage */}
          <ScrollReveal variant="up" delayMs={200}>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-4 border-b border-gray-800 pb-2">
              Lokality pôsobenia
            </h4>
            <p className="text-xs text-gray-400 leading-relaxed mb-3">
              Spišská Belá, Kežmarok, Poprad, Vysoké Tatry, Stará Ľubovňa, Lendak, Veľká Lomnica a
              celé Slovensko podľa dohody.
            </p>
            <div className="text-xs font-semibold text-amber-400">
              Pohotovostné a zmluvné zásahy
            </div>
          </ScrollReveal>

          {/* Col 4: Contact Shortcut */}
          <ScrollReveal variant="up" delayMs={300}>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-4 border-b border-gray-800 pb-2">
              Rýchly kontakt
            </h4>
            <p className="text-xs text-gray-300 font-semibold mb-1">{COMPANY_INFO.name}</p>
            <p className="text-xs text-gray-400 mb-2">
              {COMPANY_INFO.addressStreet}, {COMPANY_INFO.addressCity}
            </p>
            <p className="text-xs text-gray-300">
              Tel:{' '}
              <a
                className="text-[#eab334] font-bold hover:underline"
                href={COMPANY_INFO.phoneHref}
              >
                {COMPANY_INFO.phoneDisplay}
              </a>
            </p>
            <p className="text-xs text-gray-300 mt-1">
              Email:{' '}
              <a className="hover:underline" href={`mailto:${COMPANY_INFO.email}`}>
                {COMPANY_INFO.email}
              </a>
            </p>
            <a
              className="mt-3 inline-flex items-center gap-2 px-3 py-1.5 rounded bg-gray-800/80 hover:bg-[#eab334] text-gray-200 hover:text-gray-950 border border-gray-700 hover:border-[#eab334] text-xs font-bold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#eab334]"
              href={COMPANY_INFO.facebookUrl}
              rel="noopener noreferrer"
              target="_blank"
            >
              <svg aria-hidden="true" className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
              </svg>
              <span>Sledujte nás na Facebooku</span>
            </a>
          </ScrollReveal>
        </div>

        {/* Bottom Bar with Copyright */}
        <div className="mt-12 pt-8 border-t border-gray-800/80 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500">
          <p>© 2008 – {new Date().getFullYear()} {COMPANY_INFO.name} Všetky práva vyhradené.</p>
          <div className="flex space-x-4 mt-3 sm:mt-0">
            <span>Ochrana osobných údajov (GDPR)</span>
            <span>•</span>
            <span>STN / Vyhláška 508/2009 Z.z.</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export const QuickContactWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  React.useEffect(() => {
    const onScroll = () => {
      setShowBackToTop((prev) => {
        const next = window.scrollY > 450;
        return prev === next ? prev : next;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  React.useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      {showBackToTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Späť na začiatok stránky"
          title="Späť hore"
          className="animate-fade-in w-11 h-11 rounded-full bg-gray-900/90 hover:bg-amber-500 text-amber-400 hover:text-gray-950 border border-gray-700 shadow-xl flex items-center justify-center cursor-pointer transition-all hover:-translate-y-1 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#eab334]"
        >
          <svg aria-hidden="true" className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2.5"
              d="M5 15l7-7 7 7"
            />
          </svg>
        </button>
      )}

      {isOpen && (
        <div
          id="quick-contact-menu"
          className="flex flex-col gap-2 p-2 bg-gray-900/95 backdrop-blur-md rounded-2xl border border-gray-700 shadow-2xl animate-fade-in"
        >
          <a
            href={COMPANY_INFO.phoneHref}
            className="flex items-center gap-3 px-4 py-2.5 rounded-xl bg-gray-800 hover:bg-amber-500 hover:text-gray-950 text-white text-xs font-bold transition-all shadow group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#eab334]"
          >
            <svg
              aria-hidden="true"
              className="w-4 h-4 text-amber-400 group-hover:text-gray-950"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
              />
            </svg>
            <span>Zavolať: {COMPANY_INFO.phoneShort}</span>
          </a>
          <a
            href="#kariera"
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-3 px-4 py-2.5 rounded-xl bg-gray-800 hover:bg-amber-500 hover:text-gray-950 text-white text-xs font-bold transition-all shadow group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#eab334]"
          >
            <svg
              aria-hidden="true"
              className="w-4 h-4 text-amber-400 group-hover:text-gray-950"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
              />
            </svg>
            <span>Nezáväzný dopyt online</span>
          </a>
        </div>
      )}

      <button
        id="quick-contact-toggle"
        type="button"
        aria-label={isOpen ? 'Zavrieť rýchly kontakt' : 'Otvoriť rýchly kontakt'}
        aria-expanded={isOpen}
        aria-controls="quick-contact-menu"
        onClick={() => setIsOpen((prev) => !prev)}
        className="w-14 h-14 rounded-full bg-amber-500 hover:bg-amber-400 text-gray-950 shadow-2xl flex items-center justify-center cursor-pointer transition-transform hover:scale-110 active:scale-95 border-2 border-white/20 animate-pulse-glow focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
        title="Rýchly kontakt"
      >
        <svg aria-hidden="true" className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
          />
        </svg>
      </button>
    </div>
  );
};
