/**
 * Botão flutuante de integração directa com o WhatsApp Comercial da MAGALT.
 * Fixado no canto inferior direito para facilitar o contacto imediato com os
 * representantes comerciais, enviando contexto pré-preenchido da área seleccionada.
 */

import { motion } from 'motion/react';
import { COMPANY_INFO } from '../data/companyData.js';
import { useLanguage } from '../i18n/LanguageContext';
import type { AreaInteresse } from '../types/magalt';

interface FloatingWhatsAppButtonProps {
  selectedArea?: AreaInteresse;
  selectedService?: string;
}

export function FloatingWhatsAppButton({
  selectedArea,
  selectedService,
}: FloatingWhatsAppButtonProps) {
  const { t } = useLanguage();

  const areaTraduzida = selectedArea
    ? t.contact.form.areaNomes[selectedArea] || selectedArea
    : '';
  const servicoTraduzido =
    selectedArea && selectedService
      ? t.contact.form.servicosPorArea[selectedArea]?.find(
          (item) => item.value === selectedService
        )?.label || selectedService
      : selectedService || '';

  const mensagemContexto =
    selectedArea && selectedService
      ? t.whatsappFloating.msgComContexto(areaTraduzida, servicoTraduzido)
      : t.whatsappFloating.msgGeral;

  const href = `${COMPANY_INFO.whatsappUrl}?text=${encodeURIComponent(mensagemContexto)}`;

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.whatsappFloating.ariaLabel}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 inline-flex items-center gap-2.5 h-12 sm:h-12 px-3.5 sm:px-4 rounded-xl bg-[#003B73] text-white border border-[#FCD106]/60 shadow-lg shadow-slate-900/20 hover:bg-[#002c57] hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FCD106] focus-visible:ring-offset-2"
    >
      {/* Ícone oficial do WhatsApp em SVG vetorial limpo */}
      <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#25D366] text-white shrink-0">
        <svg
          viewBox="0 0 24 24"
          className="w-4 h-4 fill-current"
          aria-hidden="true"
        >
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2m5.82 14.12c-.25.7-1.44 1.34-2 1.42-.51.08-1.17.11-1.89-.12-.44-.14-1-.33-1.72-.64-3.02-1.3-4.99-4.35-5.14-4.55-.15-.2-1.23-1.64-1.23-3.12 0-1.48.78-2.21 1.05-2.51.28-.3.61-.38.81-.38.2 0 .4 0 .58.01.19.01.44-.07.69.52.25.6.86 2.08.93 2.23.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.18-.32.4-.45.54-.15.15-.31.31-.13.61.18.3.78 1.29 1.68 2.09 1.15 1.03 2.12 1.35 2.42 1.5.3.15.48.13.66-.08.18-.2.75-.88.95-1.18.2-.3.4-.25.68-.15.28.1 1.77.83 2.07.98.3.15.5.23.58.35.08.13.08.73-.17 1.43z" />
        </svg>
      </span>
      <span className="hidden sm:inline text-sm font-semibold whitespace-nowrap">
        {t.whatsappFloating.buttonLabel}
      </span>
    </motion.a>
  );
}
