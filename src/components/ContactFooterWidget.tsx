import React, { useState } from 'react';
import { COMPANY_INFO } from '../data/siteData';
import { BrandLogo } from './BrandLogo';

export const ContactSection: React.FC = () => {
  return (
    <section className="py-20 bg-white" id="kontakt">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Contact Information Block */}
          <div className="lg:col-span-5">
            <h2 className="text-3xl font-bold text-gray-950 tracking-tight mb-6">
              Kontaktné údaje
            </h2>

            <div className="space-y-6 text-sm">
              {/* Company Details */}
              <div className="p-5 rounded-xl bg-[#f7f7f5] border border-black/[0.08]">
                <h3 className="font-bold text-base text-gray-950 mb-1">
                  {COMPANY_INFO.name}
                </h3>
                <p className="text-xs font-mono tabular-nums text-gray-600 mt-1.5">
                  IČO: {COMPANY_INFO.ico}
                </p>
                <p className="text-xs text-gray-500 mt-0.5">Zápis v Obchodnom registri SR</p>
              </div>

              {/* Address */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-stone-100 text-gray-700 flex items-center justify-center flex-shrink-0">
                  <svg aria-hidden="true" className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
                  <h4 className="font-semibold text-gray-950">Sídlo prevádzky</h4>
                  <p className="text-gray-600 mt-0.5">
                    {COMPANY_INFO.addressStreet}
                    <br />
                    {COMPANY_INFO.addressCity}
                    <br />
                    {COMPANY_INFO.addressCountry}
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-stone-100 text-gray-700 flex items-center justify-center flex-shrink-0">
                  <svg aria-hidden="true" className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                    />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-950">Telefón</h4>
                  <a
                    className="font-mono tabular-nums text-base font-bold text-[#9a6b06] hover:underline inline-block mt-0.5"
                    href={COMPANY_INFO.phoneHref}
                  >
                    {COMPANY_INFO.phoneDisplay}
                  </a>
                  <p className="text-xs text-gray-500 mt-0.5">{COMPANY_INFO.workingHours}</p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-stone-100 text-gray-700 flex items-center justify-center flex-shrink-0">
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
                  <h4 className="font-semibold text-gray-950">E-mail</h4>
                  <a
                    className="text-gray-700 hover:text-[#9a6b06] font-medium hover:underline inline-block mt-0.5"
                    href={`mailto:${COMPANY_INFO.email}`}
                  >
                    {COMPANY_INFO.email}
                  </a>
                </div>
              </div>

              {/* Facebook */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-stone-100 text-gray-700 flex items-center justify-center flex-shrink-0">
                  <svg aria-hidden="true" className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-950">Facebook</h4>
                  <a
                    className="text-gray-700 hover:text-[#9a6b06] font-medium hover:underline inline-flex items-center gap-1 mt-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#eab334] rounded"
                    href={COMPANY_INFO.facebookUrl}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    <span>EL-Mik elektro na Facebooku</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Google Maps Display Embed */}
          <div className="lg:col-span-7">
            <div className="w-full h-full min-h-[380px] rounded-2xl overflow-hidden border border-black/[0.08] relative bg-stone-100">
              <iframe
                allowFullScreen
                className="w-full h-full border-0 absolute inset-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src="https://maps.google.com/maps?q=Lipov%C3%A1%201293%2F13%2C%20059%2001%20Spi%C5%A1sk%C3%A1%20Bel%C3%A1&t=&z=14&ie=UTF8&iwloc=&output=embed"
                title="Mapa sídla EL-Mik elektro s.r.o. Spišská Belá"
              />
            </div>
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
          <div>
            <div className="mb-4">
              <BrandLogo />
            </div>
            <p className="text-xs text-gray-300 leading-relaxed mb-4">
              Elektroinštalácie pre domy, byty a firmy, fotovoltika, Smart Home, kamerové a
              zabezpečovacie systémy a revízie do 1000 V. Od roku 2008.
            </p>
            <p className="font-mono text-[11px] text-[#eab334]">
              Oprávnenie podľa Vyhl. 508/2009 Z. z.
            </p>
          </div>

          {/* Col 2: Services Quicklinks */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4 border-b border-gray-800 pb-2">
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
                  Elektrické kúrenie &amp; ohrev žľabov
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Local Coverage */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4 border-b border-gray-800 pb-2">
              Lokality pôsobenia
            </h4>
            <p className="text-xs text-gray-400 leading-relaxed mb-3">
              Spišská Belá, Kežmarok, Poprad, Vysoké Tatry, Stará Ľubovňa, Lendak, Veľká Lomnica a
              celé Slovensko podľa dohody.
            </p>
            <div className="text-xs font-medium text-[#eab334]">
              Zmluvná údržba a servis
            </div>
          </div>

          {/* Col 4: Contact Shortcut */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4 border-b border-gray-800 pb-2">
              Rýchly kontakt
            </h4>
            <p className="text-xs text-gray-300 font-semibold mb-1">{COMPANY_INFO.name}</p>
            <p className="text-xs text-gray-400 mb-2">
              {COMPANY_INFO.addressStreet}, {COMPANY_INFO.addressCity}
            </p>
            <p className="text-xs text-gray-300">
              Tel:{' '}
              <a
                className="font-mono text-[#eab334] font-semibold hover:underline"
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
              className="mt-3 inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-gray-800/80 hover:bg-[#eab334] text-gray-200 hover:text-gray-950 border border-gray-700 hover:border-[#eab334] text-xs font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#eab334]"
              href={COMPANY_INFO.facebookUrl}
              rel="noopener noreferrer"
              target="_blank"
            >
              <svg aria-hidden="true" className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
              </svg>
              <span>EL-Mik elektro na Facebooku</span>
            </a>
          </div>
        </div>

        {/* Bottom Bar with Copyright */}
        <div className="mt-12 pt-8 border-t border-gray-800/80 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500">
          <p>© 2008 – {new Date().getFullYear()} {COMPANY_INFO.name} Všetky práva vyhradené.</p>
          <div className="flex space-x-4 mt-3 sm:mt-0">
            <span>Ochrana osobných údajov (GDPR)</span>
            <span>&bull;</span>
            <span>STN / Vyhláška 508/2009 Z. z.</span>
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
          className="flex flex-col gap-2 p-2 bg-[#141b29]/95 backdrop-blur-md rounded-2xl border border-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_20px_40px_-12px_rgba(0,0,0,0.55)] animate-fade-in"
        >
          <a
            href={COMPANY_INFO.phoneHref}
            className="flex items-center gap-3 px-4 py-2.5 rounded-lg bg-white/[0.06] hover:bg-[#eab334] hover:text-gray-950 text-white text-xs font-bold transition-colors group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#eab334]"
          >
            <svg
              aria-hidden="true"
              className="w-4 h-4 text-[#eab334] group-hover:text-gray-950"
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
            <span className="font-mono tabular-nums">Zavolať: {COMPANY_INFO.phoneShort}</span>
          </a>
          <a
            href="#dopyt"
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-3 px-4 py-2.5 rounded-lg bg-white/[0.06] hover:bg-[#eab334] hover:text-gray-950 text-white text-xs font-bold transition-colors group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#eab334]"
          >
            <svg
              aria-hidden="true"
              className="w-4 h-4 text-[#eab334] group-hover:text-gray-950"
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
        className="relative w-14 h-14 rounded-full bg-[#eab334] hover:bg-[#f5c042] text-gray-950 shadow-lg flex items-center justify-center cursor-pointer transition-colors active:scale-95 border border-black/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#eab334]"
        title="Rýchly kontakt"
      >
        <svg
          aria-hidden="true"
          className={`w-6 h-6 absolute transition-all duration-200 ${
            isOpen ? 'opacity-0 scale-75 blur-[2px]' : 'opacity-100 scale-100 blur-0'
          }`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
          />
        </svg>
        <svg
          aria-hidden="true"
          className={`w-6 h-6 absolute transition-all duration-200 ${
            isOpen ? 'opacity-100 scale-100 blur-0' : 'opacity-0 scale-75 blur-[2px]'
          }`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            d="M6 18L18 6M6 6l12 12"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2.2"
          />
        </svg>
      </button>
    </div>
  );
};
