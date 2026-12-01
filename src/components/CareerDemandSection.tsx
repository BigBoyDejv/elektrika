import React, { useEffect, useRef, useState } from 'react';
import { COMPANY_INFO, DEMAND_PILLS, DemandOption } from '../data/siteData';
import { ScrollReveal } from './ScrollReveal';

interface CareerDemandSectionProps {
  selectedDemandType: DemandOption;
  onSelectDemandType: (type: DemandOption) => void;
}

export const CareerDemandSection: React.FC<CareerDemandSectionProps> = ({
  selectedDemandType,
  onSelectDemandType,
}) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const submitTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (submitTimerRef.current !== null) {
        window.clearTimeout(submitTimerRef.current);
      }
    };
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    submitTimerRef.current = window.setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 700);
  };

  const handleReset = () => {
    setName('');
    setPhone('');
    setEmail('');
    setMessage('');
    setIsSubmitted(false);
  };

  return (
    <section
      className="py-20 bg-[#161c28] text-white relative overflow-hidden"
      id="kariera"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left: Recruitment & Fast Request Form */}
          <div className="lg:col-span-7">
            <ScrollReveal variant="left">
              <p className="text-xs font-bold uppercase tracking-wider text-[#eab334] mb-2">
                Nezáväzný dopyt &amp; Cenová ponuka
              </p>
              <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight mb-4">
                Spracujem váš projekt &amp; cenovú ponuku
              </h2>
              <p className="text-gray-300 text-sm leading-relaxed mb-6">
                Plánujete elektroinštaláciu novostavby, rekonštrukciu, fotovoltiku (FTV), Smart
                Home, kamerový alebo zabezpečovací systém či revíziu? Vyplňte formulár a obratom
                sa vám ozvem ohľadom obhliadky a kalkulácie.
              </p>
            </ScrollReveal>

            <div className="space-y-3 mb-8">
              <ScrollReveal variant="left" delayMs={80}>
                <div className="flex items-center gap-2.5 text-xs sm:text-sm text-gray-200 hover:translate-x-1.5 transition-transform">
                  <span className="text-[#eab334]">✔</span> Osobný prístup a realizácia priamo od
                  Mariána Miklasa
                </div>
              </ScrollReveal>
              <ScrollReveal variant="left" delayMs={160}>
                <div className="flex items-center gap-2.5 text-xs sm:text-sm text-gray-200 hover:translate-x-1.5 transition-transform">
                  <span className="text-[#eab334]">✔</span> Dodržanie dohodnutých termínov a
                  technických noriem STN
                </div>
              </ScrollReveal>
              <ScrollReveal variant="left" delayMs={240}>
                <div className="flex items-center gap-2.5 text-xs sm:text-sm text-gray-200 hover:translate-x-1.5 transition-transform">
                  <span className="text-[#eab334]">✔</span> Kompletný servis od obhliadky cez
                  montáž až po revíznu správu
                </div>
              </ScrollReveal>
            </div>

            {/* Submission Form Component */}
            <ScrollReveal variant="up" delayMs={220}>
              <div className="max-w-xl">
                {/* Quick Inquiry Type Switcher Pills */}
                <div className="mb-4 flex flex-wrap gap-2" role="group" aria-label="Rýchly výber typu dopytu">
                  {DEMAND_PILLS.map((pill) => {
                    const isSelected = selectedDemandType === pill.value;
                    return (
                      <button
                        key={pill.value}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => onSelectDemandType(pill.value)}
                        className={
                          isSelected
                            ? 'form-type-pill px-3 py-1.5 rounded-lg text-xs font-bold bg-amber-500 text-gray-950 cursor-pointer transition-all shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-white'
                            : 'form-type-pill px-3 py-1.5 rounded-lg text-xs font-semibold bg-gray-800 text-gray-300 hover:text-white cursor-pointer transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500'
                        }
                      >
                        {pill.label}
                      </button>
                    );
                  })}
                </div>

                {!isSubmitted ? (
                  <form
                    id="demand-form"
                    onSubmit={handleSubmit}
                    className="space-y-4 bg-gray-900/80 p-6 rounded-lg border border-gray-800 shadow-xl transition-all duration-300"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          className="block text-xs font-bold text-gray-300 mb-1.5"
                          htmlFor="name"
                        >
                          Meno a priezvisko <span className="text-amber-400">*</span>
                        </label>
                        <input
                          autoComplete="name"
                          className="w-full px-3.5 py-2.5 text-xs bg-gray-950/70 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all outline-none"
                          id="name"
                          name="name"
                          placeholder="napr. Ján Novák"
                          required
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                        />
                      </div>
                      <div>
                        <label
                          className="block text-xs font-bold text-gray-300 mb-1.5"
                          htmlFor="phone"
                        >
                          Telefónne číslo <span className="text-amber-400">*</span>
                        </label>
                        <input
                          autoComplete="tel"
                          className="w-full px-3.5 py-2.5 text-xs bg-gray-950/70 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all outline-none"
                          id="phone"
                          name="phone"
                          placeholder="+421 9xx xxx xxx"
                          required
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        className="block text-xs font-bold text-gray-300 mb-1.5"
                        htmlFor="email"
                      >
                        Váš E-mail <span className="text-amber-400">*</span>
                      </label>
                      <input
                        autoComplete="email"
                        className="w-full px-3.5 py-2.5 text-xs bg-gray-950/70 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all outline-none"
                        id="email"
                        name="email"
                        placeholder="jan.novak@priklad.sk"
                        required
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                    </div>

                    <div>
                      <label
                        className="block text-xs font-bold text-gray-300 mb-1.5"
                        htmlFor="type"
                      >
                        Typ požiadavky / Zákazky
                      </label>
                      <select
                        className="w-full px-3.5 py-2.5 text-xs bg-gray-950/70 border border-gray-700 rounded-lg text-white focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all outline-none"
                        id="type"
                        value={selectedDemandType}
                        onChange={(e) => onSelectDemandType(e.target.value as DemandOption)}
                      >
                        <option value="Cenová ponuka: Elektroinštalácia (Dom / Byt / Hala)">
                          Cenová ponuka: Elektroinštalácia (Dom / Byt / Hala)
                        </option>
                        <option value="Cenová ponuka: Fotovoltika (FTV) na kľúč">
                          Cenová ponuka: Fotovoltika (FTV) na kľúč
                        </option>
                        <option value="Cenová ponuka: Inteligentná domácnosť (Smart Home)">
                          Cenová ponuka: Inteligentná domácnosť (Smart Home)
                        </option>
                        <option value="Cenová ponuka: Kamerový & Zabezpečovací systém">
                          Cenová ponuka: Kamerový &amp; Zabezpečovací systém
                        </option>
                        <option value="Odborná revízia a prehliadka (OPaOS) do 1000V">
                          Odborná revízia a prehliadka (OPaOS) do 1000V
                        </option>
                      </select>
                    </div>

                    <div>
                      <label
                        className="block text-xs font-bold text-gray-300 mb-1.5"
                        htmlFor="message"
                      >
                        Stručný popis vašej požiadavky
                      </label>
                      <textarea
                        className="w-full px-3.5 py-2.5 text-xs bg-gray-950/70 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all outline-none"
                        id="message"
                        placeholder="Uveďte lokalitu stavby, predpokladaný termín alebo rozsah výkresov..."
                        rows={3}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                      />
                    </div>

                    <button
                      id="submit-btn"
                      disabled={isSubmitting}
                      className="btn-shimmer w-full mt-2 py-3.5 bg-amber-500 hover:bg-amber-400 active:scale-[0.99] text-gray-950 text-xs font-black uppercase tracking-wider rounded-lg transition-all shadow-xl shadow-amber-500/20 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white flex items-center justify-center gap-2 disabled:opacity-70"
                      type="submit"
                    >
                      {isSubmitting ? (
                        <>
                          <span>Odosielam...</span>
                          <div className="w-4 h-4 border-2 border-gray-950 border-t-transparent rounded-full animate-spin" />
                        </>
                      ) : (
                        <>
                          <span>Odoslať dopyt / Žiadosť o kalkuláciu</span>
                          <svg
                            className="w-4 h-4"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.5"
                            viewBox="0 0 24 24"
                          >
                            <path
                              d="M14 5l7 7m0 0l-7 7m7-7H3"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </>
                      )}
                    </button>

                    <div className="flex items-center justify-center gap-2 text-[11px] text-gray-400 mt-2">
                      <svg
                        className="w-3.5 h-3.5 text-emerald-400"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                        />
                      </svg>
                      <span>
                        Vaše údaje spracúvame dôverne v zmysle GDPR výlučne pre kalkuláciu.
                      </span>
                    </div>
                  </form>
                ) : (
                  <div
                    id="form-success-box"
                    role="status"
                    aria-live="polite"
                    className="bg-gray-900/95 p-8 rounded-lg border border-emerald-500/50 shadow-2xl text-center animate-fade-in"
                  >
                    <div className="w-14 h-14 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto mb-4 border border-emerald-500/40">
                      <svg
                        className="w-8 h-8"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          d="M5 13l4 4L19 7"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2.5"
                        />
                      </svg>
                    </div>
                    <h3 className="text-lg font-bold text-white mb-2">
                      Dopyt bol úspešne odoslaný!
                    </h3>
                    <p className="text-xs text-gray-300 leading-relaxed mb-6">
                      Ďakujeme za prejavenú dôveru. Vašu požiadavku spracujeme a budeme vás
                      kontaktovať v priebehu 24 hodín s orientačnou kalkuláciou.
                    </p>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="px-5 py-2.5 bg-gray-800 hover:bg-gray-700 text-amber-400 text-xs font-bold rounded-lg border border-gray-700 transition-colors cursor-pointer"
                    >
                      Zadať ďalší dopyt
                    </button>
                  </div>
                )}
              </div>
            </ScrollReveal>
          </div>

          {/* Right: Electrician Team Photo */}
          <div className="lg:col-span-5 flex justify-center">
            <ScrollReveal variant="right" delayMs={180} durationMs={850} className="w-full max-w-md">
              <div className="relative w-full">
                <div className="rounded-lg overflow-hidden border border-gray-700 shadow-2xl bg-gray-800 group">
                  <img
                    alt="Elektrikári v prilbách s náradím"
                    className="w-full h-[520px] object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    decoding="async"
                    loading="lazy"
                    src={COMPANY_INFO.careerTeamUrl}
                  />
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
};
