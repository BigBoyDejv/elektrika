import React, { useRef, useState } from 'react';
import { COMPANY_INFO, DEMAND_PILLS, DemandOption } from '../data/siteData';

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
  const [gdprAccepted, setGdprAccepted] = useState(true);
  const [errors, setErrors] = useState<{
    name?: string;
    phone?: string;
    email?: string;
    gdpr?: string;
  }>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const nameRef = useRef<HTMLInputElement | null>(null);
  const phoneRef = useRef<HTMLInputElement | null>(null);
  const emailRef = useRef<HTMLInputElement | null>(null);
  const gdprRef = useRef<HTMLInputElement | null>(null);

  const validate = () => {
    const nextErrors: typeof errors = {};
    if (name.trim().length < 2) {
      nextErrors.name = 'Zadajte prosím vaše meno a priezvisko.';
    }
    const digits = phone.replace(/[^\d]/g, '');
    if (digits.length < 9) {
      nextErrors.phone = 'Zadajte platné telefónne číslo (min. 9 číslic).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Zadajte platnú e-mailovú adresu.';
    }
    if (!gdprAccepted) {
      nextErrors.gdpr = 'Pre odoslanie dopytu je potrebný súhlas so spracovaním údajov.';
    }
    setErrors(nextErrors);

    if (nextErrors.name) nameRef.current?.focus();
    else if (nextErrors.phone) phoneRef.current?.focus();
    else if (nextErrors.email) emailRef.current?.focus();
    else if (nextErrors.gdpr) gdprRef.current?.focus();

    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${COMPANY_INFO.email}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          _subject: `Nový dopyt z webu: ${selectedDemandType}`,
          _replyto: email.trim(),
          _captcha: 'false',
          _template: 'table',
          Meno: name.trim(),
          Telefón: phone.trim(),
          Email: email.trim(),
          'Typ požiadavky': selectedDemandType,
          Popis: message.trim() || '(bez popisu)',
        }),
      });

      if (!res.ok) {
        throw new Error('HTTP error');
      }
      setIsSubmitted(true);
    } catch {
      setSubmitError(
        'Odoslanie cez server zlyhalo. Použite prosím tlačidlo nižšie na otvorenie e-mailu alebo nám zavolajte.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setName('');
    setPhone('');
    setEmail('');
    setMessage('');
    setErrors({});
    setSubmitError(null);
    setIsSubmitted(false);
  };

  const mailtoHref = `mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(
    `Dopyt z webu: ${selectedDemandType}`
  )}&body=${encodeURIComponent(
    `Meno: ${name}\nTelefón: ${phone}\nE-mail: ${email}\nTyp požiadavky: ${selectedDemandType}\n\nPopis:\n${message || '(bez popisu)'}`
  )}`;

  return (
    <section
      className="py-20 bg-[#161c28] text-white relative overflow-hidden"
      id="dopyt"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left: Fast Request Form */}
          <div className="lg:col-span-7">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-4">
              Vyžiadajte si obhliadku alebo cenovú ponuku
            </h2>
            <p className="text-gray-300 text-[15px] leading-relaxed mb-6 max-w-xl">
              Plánujete elektroinštaláciu novostavby, rekonštrukciu, fotovoltiku, Smart Home,
              kamery, alarm alebo revíziu? Napíšte nám základné údaje a ozveme sa vám ohľadom
              obhliadky a kalkulácie.
            </p>

            <ul className="space-y-2.5 mb-8 text-sm text-gray-200">
              {[
                'Osobná obhliadka a odborná realizácia bez zbytočných sprostredkovateľov',
                'Dodržanie dohodnutých termínov a technických noriem STN',
                'Všetko od návrhu a montáže až po záverečnú revíznu správu',
              ].map((point) => (
                <li key={point} className="flex items-center gap-3">
                  <svg
                    aria-hidden="true"
                    className="w-4 h-4 text-[#eab334] flex-shrink-0"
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
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            {/* Submission Form Component */}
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
                            ? 'px-3.5 py-2 min-h-[40px] rounded-lg text-xs font-bold bg-[#eab334] text-gray-950 cursor-pointer transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white'
                            : 'px-3.5 py-2 min-h-[40px] rounded-lg text-xs font-medium bg-gray-800/90 text-gray-200 border border-gray-700 hover:border-gray-500 hover:text-white cursor-pointer transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#eab334]'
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
                    noValidate
                    onSubmit={handleSubmit}
                    className="space-y-4 bg-[#1c2434] p-6 rounded-2xl border border-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_20px_40px_-20px_rgba(0,0,0,0.55)]"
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
                          ref={nameRef}
                          autoComplete="name"
                          aria-invalid={Boolean(errors.name)}
                          className={`w-full px-3.5 py-2.5 text-xs bg-[#0f141e]/80 border rounded-lg text-white placeholder-gray-500 focus:ring-2 focus:ring-[#eab334] focus:border-[#eab334] transition-colors outline-none ${
                            errors.name ? 'border-red-500' : 'border-white/10'
                          }`}
                          id="name"
                          name="name"
                          placeholder="napr. Ján Novák…"
                          required
                          type="text"
                          value={name}
                          onChange={(e) => {
                            setName(e.target.value);
                            if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                          }}
                        />
                        {errors.name && (
                          <p className="text-[11px] text-red-400 mt-1">{errors.name}</p>
                        )}
                      </div>
                      <div>
                        <label
                          className="block text-xs font-bold text-gray-300 mb-1.5"
                          htmlFor="phone"
                        >
                          Telefónne číslo <span className="text-amber-400">*</span>
                        </label>
                        <input
                          ref={phoneRef}
                          autoComplete="tel"
                          inputMode="tel"
                          aria-invalid={Boolean(errors.phone)}
                          className={`w-full px-3.5 py-2.5 text-xs font-mono tabular-nums bg-[#0f141e]/80 border rounded-lg text-white placeholder-gray-500 focus:ring-2 focus:ring-[#eab334] focus:border-[#eab334] transition-colors outline-none ${
                            errors.phone ? 'border-red-500' : 'border-white/10'
                          }`}
                          id="phone"
                          name="phone"
                          placeholder="+421 9xx xxx xxx…"
                          required
                          type="tel"
                          value={phone}
                          onChange={(e) => {
                            setPhone(e.target.value);
                            if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                          }}
                        />
                        {errors.phone && (
                          <p className="text-[11px] text-red-400 mt-1">{errors.phone}</p>
                        )}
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
                        ref={emailRef}
                        autoComplete="email"
                        spellCheck={false}
                        aria-invalid={Boolean(errors.email)}
                        className={`w-full px-3.5 py-2.5 text-xs bg-[#0f141e]/80 border rounded-lg text-white placeholder-gray-500 focus:ring-2 focus:ring-[#eab334] focus:border-[#eab334] transition-colors outline-none ${
                          errors.email ? 'border-red-500' : 'border-white/10'
                        }`}
                        id="email"
                        name="email"
                        placeholder="jan.novak@priklad.sk…"
                        required
                        type="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                        }}
                      />
                      {errors.email && (
                        <p className="text-[11px] text-red-400 mt-1">{errors.email}</p>
                      )}
                    </div>

                    <div>
                      <label
                        className="block text-xs font-bold text-gray-300 mb-1.5"
                        htmlFor="type"
                      >
                        Typ požiadavky / Zákazky
                      </label>
                      <select
                        className="w-full px-3.5 py-2.5 text-xs bg-[#0f141e] border border-white/10 rounded-lg text-white focus:ring-2 focus:ring-[#eab334] focus:border-[#eab334] transition-colors outline-none"
                        id="type"
                        name="type"
                        value={selectedDemandType}
                        onChange={(e) => onSelectDemandType(e.target.value as DemandOption)}
                      >
                        <option className="bg-[#0f141e] text-white" value="Cenová ponuka: Elektroinštalácia (Dom / Byt / Hala)">
                          Cenová ponuka: Elektroinštalácia (Dom / Byt / Hala)
                        </option>
                        <option className="bg-[#0f141e] text-white" value="Cenová ponuka: Fotovoltika (FTV) na kľúč">
                          Cenová ponuka: Fotovoltika (FTV) na kľúč
                        </option>
                        <option className="bg-[#0f141e] text-white" value="Cenová ponuka: Inteligentná domácnosť (Smart Home)">
                          Cenová ponuka: Inteligentná domácnosť (Smart Home)
                        </option>
                        <option className="bg-[#0f141e] text-white" value="Cenová ponuka: Kamerový & Zabezpečovací systém">
                          Cenová ponuka: Kamerový &amp; Zabezpečovací systém
                        </option>
                        <option className="bg-[#0f141e] text-white" value="Odborná revízia a prehliadka (OPaOS) do 1000V">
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
                        className="w-full px-3.5 py-2.5 text-xs bg-[#0f141e]/80 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:ring-2 focus:ring-[#eab334] focus:border-[#eab334] transition-colors outline-none"
                        id="message"
                        name="message"
                        placeholder="Uveďte lokalitu stavby, predpokladaný termín alebo rozsah prác…"
                        rows={3}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                      />
                    </div>

                    <div className="pt-1">
                      <label className="flex items-start gap-2.5 text-[11px] text-gray-300 cursor-pointer select-none">
                        <input
                          ref={gdprRef}
                          type="checkbox"
                          checked={gdprAccepted}
                          onChange={(e) => {
                            setGdprAccepted(e.target.checked);
                            if (errors.gdpr) setErrors((prev) => ({ ...prev, gdpr: undefined }));
                          }}
                          className="mt-0.5 rounded border-gray-600 bg-[#0f141e] text-[#eab334] focus:ring-[#eab334]"
                        />
                        <span>
                          Súhlasím so spracovaním osobných údajov v zmysle GDPR výlučne za účelom
                          vypracovania cenovej ponuky.
                        </span>
                      </label>
                      {errors.gdpr && (
                        <p className="text-[11px] text-red-400 mt-1">{errors.gdpr}</p>
                      )}
                    </div>

                    {submitError && (
                      <div
                        role="alert"
                        className="p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-xs text-red-200 flex flex-col gap-2"
                      >
                        <p>{submitError}</p>
                        <a
                          href={mailtoHref}
                          className="font-semibold text-[#eab334] hover:underline self-start"
                        >
                          Odoslať priamo cez e-mailového klienta
                        </a>
                      </div>
                    )}

                    <button
                      id="submit-btn"
                      disabled={isSubmitting}
                      className="w-full mt-2 py-3.5 min-h-[48px] bg-[#eab334] hover:bg-[#f5c042] active:scale-[0.99] text-gray-950 text-sm font-bold rounded-lg transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white flex items-center justify-center gap-2 disabled:opacity-70"
                      type="submit"
                    >
                      {isSubmitting ? (
                        <>
                          <span>Odosielam…</span>
                          <div className="w-4 h-4 border-2 border-gray-950 border-t-transparent rounded-full animate-spin" />
                        </>
                      ) : (
                        <>
                          <span>Vyžiadať kalkuláciu a termín</span>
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
                  </form>
                ) : (
                  <div
                    id="form-success-box"
                    role="status"
                    aria-live="polite"
                    className="bg-gray-900/95 p-8 rounded-xl border border-emerald-500/50 shadow-2xl text-center animate-fade-in"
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
                      Dopyt bol úspešne pripravený!
                    </h3>
                    <p className="text-xs text-gray-300 leading-relaxed mb-5">
                      Ďakujeme, <strong className="text-white">{name}</strong>. Ozveme sa vám na{' '}
                      <span className="font-mono text-amber-400">{phone}</span> v priebehu 24 hodín.
                      Pre okamžité odoslanie priamo z e-mailu môžete použiť tlačidlo nižšie.
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-3">
                      <a
                        href={mailtoHref}
                        className="px-5 py-2.5 bg-amber-500 hover:bg-amber-400 text-gray-950 text-xs font-extrabold rounded-lg transition-colors"
                      >
                        Odoslať priamo e-mailom
                      </a>
                      <button
                        type="button"
                        onClick={handleReset}
                        className="px-5 py-2.5 bg-gray-800 hover:bg-gray-700 text-amber-400 text-xs font-bold rounded-lg border border-gray-700 transition-colors cursor-pointer"
                      >
                        Zadať ďalší dopyt
                      </button>
                    </div>
                  </div>
                )}
              </div>
          </div>

          {/* Right: Technical Switchboard Photo (Dark Mode Depth) */}
          <div className="lg:col-span-5 flex justify-center lg:sticky lg:top-28">
            <div className="w-full max-w-md rounded-2xl overflow-hidden border border-white/10 bg-[#1c2434] shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_20px_40px_-20px_rgba(0,0,0,0.55)]">
              <img
                alt="Profesionálne zapojenie rozvádzača podľa STN"
                className="w-full h-[460px] object-cover"
                decoding="async"
                loading="lazy"
                src={COMPANY_INFO.careerTeamUrl}
              />
              <div className="p-5 bg-[#1c2434] border-t border-white/[0.08]">
                <p className="font-mono text-xs text-[#eab334] mb-1">
                  Obhliadka &amp; výkaz výmer
                </p>
                <p className="text-sm text-gray-200 leading-relaxed">
                  Cenovú ponuku spracujeme podľa projektovej dokumentácie alebo osobnej obhliadky
                  priamo na stavbe.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
