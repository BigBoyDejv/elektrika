import { useEffect, useState } from 'react';
import { Agentation } from 'agentation';
import { DemandOption } from './data/siteData';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import {
  BrandsSection,
  ProjectsSection,
  RegionsSection,
} from './components/ProjectsBrandsRegions';
import { CareerDemandSection } from './components/CareerDemandSection';
import {
  ContactSection,
  Footer,
  QuickContactWidget,
} from './components/ContactFooterWidget';

export function App() {
  const [selectedDemandType, setSelectedDemandType] = useState<DemandOption>(
    'Cenová ponuka: Elektroinštalácia (Dom / Byt / Hala)'
  );
  const [isLoading, setIsLoading] = useState(() => {
    if (typeof window === 'undefined') return false;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const [loaderVisible, setLoaderVisible] = useState(isLoading);

  useEffect(() => {
    if (!isLoading) return;

    const fadeTimer = window.setTimeout(() => {
      setIsLoading(false);
    }, 750);

    const removeTimer = window.setTimeout(() => {
      setLoaderVisible(false);
    }, 1250);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(removeTimer);
    };
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <a
        href="#hlavny-obsah"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[110] focus:px-4 focus:py-2.5 focus:rounded-lg focus:bg-[#eab334] focus:text-gray-950 focus:font-extrabold focus:text-sm focus:shadow-xl focus:outline-none focus:ring-2 focus:ring-white"
      >
        Preskočiť na hlavný obsah
      </a>

      {loaderVisible && (
        <div
          role="status"
          aria-label="Načítavam stránku"
          aria-hidden={!isLoading}
          className={`fixed inset-0 z-[100] bg-[#0a0f1d] flex flex-col items-center justify-center transition-opacity duration-500 ease-out ${
            isLoading ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        >
          <span className="loader" />
        </div>
      )}

      <Header />
      <main id="hlavny-obsah" className="flex-1">
        <HeroSection />
        <AboutSection />
        <ServicesSection onSelectServiceForDemand={setSelectedDemandType} />
        <ProjectsSection />
        <BrandsSection />
        <RegionsSection />
        <CareerDemandSection
          selectedDemandType={selectedDemandType}
          onSelectDemandType={setSelectedDemandType}
        />
        <ContactSection />
      </main>
      <Footer />
      <QuickContactWidget />
      {import.meta.env.DEV && <Agentation endpoint="http://localhost:4747" />}
    </div>
  );
}

export default App;
