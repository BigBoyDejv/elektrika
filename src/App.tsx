import { useState } from 'react';
import { DemandOption } from './data/siteData';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import {
  BrandsSection,
  ProcessSection,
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

  return (
    <div className="min-h-screen flex flex-col">
      <a
        href="#hlavny-obsah"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[110] focus:px-4 focus:py-2.5 focus:rounded-lg focus:bg-[#eab334] focus:text-gray-950 focus:font-extrabold focus:text-sm focus:shadow-xl focus:outline-none focus:ring-2 focus:ring-white"
      >
        Preskočiť na hlavný obsah
      </a>

      <Header />
      <main id="hlavny-obsah" className="flex-1">
        <HeroSection />
        <AboutSection />
        <ServicesSection onSelectServiceForDemand={setSelectedDemandType} />
        <ProjectsSection />
        <BrandsSection />
        <RegionsSection />
        <ProcessSection />
        <CareerDemandSection
          selectedDemandType={selectedDemandType}
          onSelectDemandType={setSelectedDemandType}
        />
        <ContactSection />
      </main>
      <Footer />
      <QuickContactWidget />
    </div>
  );
}

export default App;
