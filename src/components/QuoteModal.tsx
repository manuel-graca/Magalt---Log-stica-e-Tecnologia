/**
 * Modal interactivo para solicitação rápida de proposta comercial.
 * Accionado a partir do botão "Solicitar Proposta" na barra de navegação superior.
 */

import { useEffect } from 'react';
import { X } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import type { AreaInteresse } from '../types/magalt';
import { QuoteFormFields } from './QuoteFormFields';

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedArea: AreaInteresse;
  selectedService: string;
}

export function QuoteModal({
  isOpen,
  onClose,
  selectedArea,
  selectedService,
}: QuoteModalProps) {
  const { t } = useLanguage();

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-proposta-titulo"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="relative w-full max-w-2xl max-h-[92vh] overflow-y-auto rounded-xl bg-white border border-slate-200 p-6 sm:p-8 shadow-xl">
        <div className="flex items-start justify-between gap-4 pb-5 mb-6 border-b border-slate-200">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#003B73]">
              {t.contact.modalEyebrow}
            </p>
            <h2
              id="modal-proposta-titulo"
              className="mt-1 font-display text-2xl font-bold text-[#0F172A]"
            >
              {t.contact.modalTitulo}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={t.contact.modalCloseAria}
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-[#003B73] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <QuoteFormFields
          selectedArea={selectedArea}
          selectedService={selectedService}
          idPrefix="modal"
        />
      </div>
    </div>
  );
}
