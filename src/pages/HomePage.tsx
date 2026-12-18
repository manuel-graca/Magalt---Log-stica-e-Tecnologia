/**
 * Página institucional principal (SPA) da MAGALT – Logística e Tecnologia.
 * Orquestra a barra de progresso de leitura, animações ao scroll (com respeito
 * por prefers-reduced-motion) e sincronização contextual dos formulários de proposta.
 */

import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Navbar } from '../components/Navbar';
import { HeroSection } from '../components/HeroSection';
import { AboutSection } from '../components/AboutSection';
import { ServicesSection } from '../components/ServicesSection';
import { OperationsGallerySection } from '../components/OperationsGallerySection';
import { CommercialProductsSection } from '../components/CommercialProductsSection';
import { AcademySection } from '../components/AcademySection';
import { TestimonialsSection } from '../components/TestimonialsSection';
import { CareersSection } from '../components/CareersSection';
import { FaqSection } from '../components/FaqSection';
import { ContactSection } from '../components/ContactSection';
import { Footer } from '../components/Footer';
import { QuoteModal } from '../components/QuoteModal';
import { ScrollProgressBar } from '../components/MotionPrimitives';
import { FloatingWhatsAppButton } from '../components/FloatingWhatsAppButton';
import type { AreaInteresse } from '../types/magalt';

export function HomePage() {
  const [selectedArea, setSelectedArea] = useState<AreaInteresse>(
    'Serviços Logísticos'
  );
  const [selectedService, setSelectedService] = useState<string>('Procurement');
  const [prefillDescription, setPrefillDescription] = useState<string>('');
  const [proposalModalOpen, setProposalModalOpen] = useState(false);

  const handleSelectForContact = (
    area: AreaInteresse,
    service: string,
    prefillNote?: string
  ) => {
    setSelectedArea(area);
    setSelectedService(service);
    setPrefillDescription(prefillNote || '');

    const contactosEl = document.getElementById('contactos');
    if (contactosEl) {
      contactosEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-white text-[#0F172A]">
        <ScrollProgressBar />
        <Navbar onOpenProposalModal={() => setProposalModalOpen(true)} />

        <main className="flex-1">
          <HeroSection />
          <AboutSection />
          <ServicesSection onSelectServiceForQuote={handleSelectForContact} />
          <OperationsGallerySection
            onSelectServiceForQuote={handleSelectForContact}
          />
          <CommercialProductsSection
            onSelectProductsForQuote={handleSelectForContact}
          />
          <AcademySection onPreRegisterCourse={handleSelectForContact} />
          <TestimonialsSection onSelectServiceForQuote={handleSelectForContact} />
          <CareersSection />
          <FaqSection />
          <ContactSection
            selectedArea={selectedArea}
            selectedService={selectedService}
            prefillDescription={prefillDescription}
          />
        </main>

        <Footer />

        <QuoteModal
          isOpen={proposalModalOpen}
          onClose={() => setProposalModalOpen(false)}
          selectedArea={selectedArea}
          selectedService={selectedService}
        />

        <FloatingWhatsAppButton
          selectedArea={selectedArea}
          selectedService={selectedService}
        />
      </div>
    </MotionConfig>
  );
}
