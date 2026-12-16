/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { MetricsAndAdvantagesSection } from './components/MetricsAndAdvantagesSection';
import { QuoteSection } from './components/QuoteSection';
import { ServicesSection } from './components/ServicesSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import type { ServiceId } from './data/terangaData';

export default function App() {
  const [selectedServiceId, setSelectedServiceId] = useState<ServiceId>('mariages');
  const [highlightedServiceId, setHighlightedServiceId] = useState<ServiceId | null>(null);

  const scrollToElement = (elementId: string) => {
    const target = document.getElementById(elementId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleRequestQuote = () => {
    scrollToElement('contact');
  };

  const handleSelectServiceFromOverview = (serviceId: ServiceId) => {
    setSelectedServiceId(serviceId);
    setHighlightedServiceId(serviceId);
    scrollToElement(`service-${serviceId}`);
  };

  const handleRequestServiceQuote = (serviceId: ServiceId) => {
    setSelectedServiceId(serviceId);
    setHighlightedServiceId(serviceId);
    scrollToElement('contact');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F9F8F6] text-[#141618]">
      <a
        href="#contenu-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#0F5132] focus:text-white focus:rounded-md text-sm font-medium"
      >
        Aller au contenu principal
      </a>

      <Header onRequestQuote={handleRequestQuote} />

      <main id="contenu-principal" className="flex-1">
        <HeroSection
          onRequestQuote={handleRequestQuote}
          onSelectService={handleSelectServiceFromOverview}
        />

        <AboutSection />

        <ServicesSection
          highlightedServiceId={highlightedServiceId}
          onRequestServiceQuote={handleRequestServiceQuote}
        />

        <MetricsAndAdvantagesSection />

        <TestimonialsSection />

        <FaqSection onRequestQuote={handleRequestQuote} />

        <QuoteSection
          selectedServiceId={selectedServiceId}
          onServiceChange={setSelectedServiceId}
        />
      </main>

      <Footer onSelectService={handleSelectServiceFromOverview} />
    </div>
  );
}
