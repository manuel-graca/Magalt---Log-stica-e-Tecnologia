/**
 * Secção Galeria de Operações & Infraestrutura da MAGALT (inspirada na estrutura de Galerias corporativas).
 * Exibe registos fotográficos reais das operações com filtro por unidade, ampliação em Lightbox acessível
 * e ligação directa para solicitação de proposta.
 */

import { useEffect, useState } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useLanguage } from '../i18n/LanguageContext';
import type { AreaInteresse } from '../types/magalt';
import { ResilientImage } from './ResilientImage';
import { ScrollReveal } from './MotionPrimitives';

interface OperationsGallerySectionProps {
  onSelectServiceForQuote: (area: AreaInteresse, service: string) => void;
}

type FiltroGaleria =
  | 'Todas'
  | 'Serviços Logísticos'
  | 'Tecnologia da Informação'
  | 'Academia Profissional';

const CORPORATE_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function OperationsGallerySection({
  onSelectServiceForQuote,
}: OperationsGallerySectionProps) {
  const { t } = useLanguage();
  const [filtroActivo, setFiltroActivo] = useState<FiltroGaleria>('Todas');
  const [lightboxId, setLightboxId] = useState<string | null>(null);

  const itens = t.gallery.itens;
  const itensFiltrados =
    filtroActivo === 'Todas'
      ? itens
      : itens.filter((item) => item.area === filtroActivo);

  const lightboxIndex = lightboxId
    ? itensFiltrados.findIndex((item) => item.id === lightboxId)
    : -1;
  const itemAmpliado = lightboxIndex >= 0 ? itensFiltrados[lightboxIndex] : null;

  useEffect(() => {
    if (!itemAmpliado) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxId(null);
      } else if (e.key === 'ArrowRight' && itensFiltrados.length > 1) {
        const nextIdx = (lightboxIndex + 1) % itensFiltrados.length;
        setLightboxId(itensFiltrados[nextIdx].id);
      } else if (e.key === 'ArrowLeft' && itensFiltrados.length > 1) {
        const prevIdx =
          (lightboxIndex - 1 + itensFiltrados.length) % itensFiltrados.length;
        setLightboxId(itensFiltrados[prevIdx].id);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [itemAmpliado, lightboxIndex, itensFiltrados]);

  const irAnterior = () => {
    if (itensFiltrados.length <= 1) return;
    const prevIdx =
      (lightboxIndex - 1 + itensFiltrados.length) % itensFiltrados.length;
    setLightboxId(itensFiltrados[prevIdx].id);
  };

  const irSeguinte = () => {
    if (itensFiltrados.length <= 1) return;
    const nextIdx = (lightboxIndex + 1) % itensFiltrados.length;
    setLightboxId(itensFiltrados[nextIdx].id);
  };

  return (
    <section
      id="galeria"
      className="bg-[#F8FAFC] border-b border-slate-200 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#003B73]">
                {t.gallery.etiqueta}
              </p>
              <h2
                className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A]"
                style={{ textWrap: 'balance' }}
              >
                {t.gallery.titulo}
              </h2>
              <p className="mt-3 text-base text-slate-600 leading-relaxed">
                {t.gallery.subtitulo}
              </p>
            </div>

            <div
              role="group"
              aria-label={t.gallery.titulo}
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-white border border-slate-200 rounded-xl self-start lg:self-auto"
            >
              {t.gallery.filtros.map((tab) => {
                const activo = filtroActivo === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      setFiltroActivo(tab.id);
                      setLightboxId(null);
                    }}
                    className={`relative px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#003B73] ${
                      activo ? 'text-white' : 'text-slate-600 hover:text-[#003B73]'
                    }`}
                  >
                    {activo && (
                      <motion.span
                        layoutId="gallery-tab-active"
                        transition={{ duration: 0.24, ease: CORPORATE_EASE }}
                        className="absolute inset-0 rounded-lg bg-[#003B73]"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </ScrollReveal>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {itensFiltrados.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{
                duration: 0.45,
                delay: (idx % 3) * 0.06,
                ease: CORPORATE_EASE,
              }}
              className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white hover:border-[#003B73]/50 transition-colors duration-200"
            >
              <div>
                <button
                  type="button"
                  onClick={() => setLightboxId(item.id)}
                  aria-label={`${t.gallery.ampliarAria}: ${item.titulo}`}
                  className="relative block aspect-[4/3] w-full overflow-hidden border-b border-slate-200 bg-[#001d3b] text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#003B73]"
                >
                  <ResilientImage
                    src={item.imagem}
                    alt={item.imagemAlt}
                    fallbackTitle={item.titulo}
                    className="w-full h-full object-cover object-center group-hover:scale-[1.04] transition-transform duration-300 ease-out"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#001830]/75 via-transparent to-transparent opacity-80 group-hover:opacity-95 transition-opacity"
                    aria-hidden="true"
                  />
                  <span className="absolute top-3.5 right-3.5 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#001d3b]/80 text-white border border-white/20 group-hover:bg-[#FCD106] group-hover:text-[#003B73] group-hover:border-[#FCD106] transition-colors">
                    <Maximize2 className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <div className="absolute inset-x-4 bottom-3.5 flex items-center justify-between gap-2 text-xs text-slate-100">
                    <span className="font-mono-tabular font-semibold text-[#FCD106]">
                      {item.indice}.
                    </span>
                    <span className="truncate">{item.local}</span>
                  </div>
                </button>

                <div className="p-6">
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <span>{item.areaLabel}</span>
                  </div>
                  <h3 className="mt-2 font-display text-lg font-bold text-[#0F172A] leading-snug">
                    {item.titulo}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {item.descricao}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-5 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() =>
                    onSelectServiceForQuote(item.area, item.canonicalService)
                  }
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#003B73] hover:text-[#00264a] transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#003B73] rounded-sm"
                >
                  <span>{t.gallery.solicitarCta}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Lightbox Modal para inspecção ampliada */}
      <AnimatePresence>
        {itemAmpliado && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={itemAmpliado.titulo}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => {
              if (e.target === e.currentTarget) {
                setLightboxId(null);
              }
            }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/80 backdrop-blur-xs"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.22, ease: CORPORATE_EASE }}
              className="relative w-full max-w-4xl overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-2xl"
            >
              <div className="relative aspect-[16/10] w-full bg-[#001d3b]">
                <ResilientImage
                  src={itemAmpliado.imagem}
                  alt={itemAmpliado.imagemAlt}
                  fallbackTitle={itemAmpliado.titulo}
                  className="w-full h-full object-cover object-center"
                />

                <button
                  type="button"
                  onClick={() => setLightboxId(null)}
                  aria-label={t.gallery.fecharAria}
                  className="absolute top-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-slate-950/75 text-white border border-white/20 hover:bg-[#FCD106] hover:text-[#003B73] transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>

                {itensFiltrados.length > 1 && (
                  <div className="absolute inset-x-4 top-1/2 -translate-y-1/2 flex items-center justify-between pointer-events-none">
                    <button
                      type="button"
                      onClick={irAnterior}
                      aria-label={t.gallery.prevAria}
                      className="pointer-events-auto inline-flex h-10 w-10 items-center justify-center rounded-lg bg-slate-950/75 text-white border border-white/20 hover:bg-[#FCD106] hover:text-[#003B73] transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={irSeguinte}
                      aria-label={t.gallery.nextAria}
                      className="pointer-events-auto inline-flex h-10 w-10 items-center justify-center rounded-lg bg-slate-950/75 text-white border border-white/20 hover:bg-[#FCD106] hover:text-[#003B73] transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>
                )}
              </div>

              <div className="p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                <div>
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <span className="font-mono-tabular font-semibold text-[#003B73]">
                      {itemAmpliado.indice}.
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{itemAmpliado.areaLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{itemAmpliado.local}</span>
                  </div>
                  <h3 className="mt-1.5 font-display text-xl font-bold text-[#0F172A]">
                    {itemAmpliado.titulo}
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-600 max-w-2xl">
                    {itemAmpliado.descricao}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    const { area, canonicalService } = itemAmpliado;
                    setLightboxId(null);
                    onSelectServiceForQuote(area, canonicalService);
                  }}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#003B73] px-5 py-3 text-sm font-semibold text-white hover:bg-[#002a54] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>{t.gallery.solicitarCta}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
