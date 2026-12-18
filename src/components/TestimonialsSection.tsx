/**
 * Secção de Depoimentos de Clientes da MAGALT.
 * Apresenta um carrossel interactivo com casos reais de impacto em Logística,
 * Tecnologia e Academia Profissional, com selecção directa e animações fluidas.
 */

import { useEffect, useState } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Quote,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useLanguage } from '../i18n/LanguageContext';
import type { AreaInteresse } from '../types/magalt';
import { ScrollReveal } from './MotionPrimitives';
import { ResilientImage } from './ResilientImage';

interface TestimonialsSectionProps {
  onSelectServiceForQuote: (area: AreaInteresse, service: string) => void;
}

const CORPORATE_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function TestimonialsSection({
  onSelectServiceForQuote,
}: TestimonialsSectionProps) {
  const { t } = useLanguage();
  const depoimentos = t.testimonials.itens;
  const [activoIdx, setActivoIdx] = useState(0);
  const [direccao, setDireccao] = useState<1 | -1>(1);
  const [pausado, setPausado] = useState(false);

  // Rotação automática suave que pausa no hover/foco e respeita prefers-reduced-motion
  useEffect(() => {
    if (pausado || depoimentos.length <= 1) return;
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const timer = window.setInterval(() => {
      setDireccao(1);
      setActivoIdx((prev) => (prev + 1) % depoimentos.length);
    }, 7500);

    return () => window.clearInterval(timer);
  }, [pausado, depoimentos.length]);

  const irParaAnterior = () => {
    setDireccao(-1);
    setActivoIdx((prev) => (prev - 1 + depoimentos.length) % depoimentos.length);
  };

  const irParaSeguinte = () => {
    setDireccao(1);
    setActivoIdx((prev) => (prev + 1) % depoimentos.length);
  };

  const seleccionarIndice = (index: number) => {
    setDireccao(index >= activoIdx ? 1 : -1);
    setActivoIdx(index);
  };

  const atual = depoimentos[activoIdx] || depoimentos[0];

  return (
    <section
      id="depoimentos"
      className="bg-[#F8FAFC] border-b border-slate-200 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Cabeçalho da secção e controlos do carrossel */}
        <ScrollReveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#003B73]">
                {t.testimonials.etiqueta}
              </p>
              <h2
                className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A]"
                style={{ textWrap: 'balance' }}
              >
                {t.testimonials.titulo}
              </h2>
              <p className="mt-3 text-base text-slate-600 leading-relaxed">
                {t.testimonials.subtitulo}
              </p>
            </div>

            <div className="flex items-center gap-3 self-start lg:self-auto">
              <span className="font-mono-tabular text-xs font-medium text-slate-500 mr-1">
                {String(activoIdx + 1).padStart(2, '0')} /{' '}
                {String(depoimentos.length).padStart(2, '0')}
              </span>
              <button
                type="button"
                onClick={irParaAnterior}
                aria-label={t.testimonials.prevAria}
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-300 bg-white text-[#003B73] hover:bg-[#003B73] hover:text-white hover:border-[#003B73] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#003B73]"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={irParaSeguinte}
                aria-label={t.testimonials.nextAria}
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-300 bg-white text-[#003B73] hover:bg-[#003B73] hover:text-white hover:border-[#003B73] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#003B73]"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </ScrollReveal>

        {/* Palco principal do Carrossel */}
        <ScrollReveal delay={0.06}>
          <div
            onMouseEnter={() => setPausado(true)}
            onMouseLeave={() => setPausado(false)}
            onFocusCapture={() => setPausado(true)}
            onBlurCapture={() => setPausado(false)}
            aria-roledescription="carousel"
            aria-label={t.testimonials.titulo}
            className="mt-10 rounded-2xl border border-slate-200 bg-[#F8FAFC] overflow-hidden"
          >
            <div className="p-6 sm:p-10 lg:p-12">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={atual.id}
                  initial={{ opacity: 0, x: direccao * 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: direccao * -24 }}
                  transition={{ duration: 0.34, ease: CORPORATE_EASE }}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
                >
                  {/* Retrato e identificação do cliente */}
                  <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-start gap-5">
                    <div className="w-24 h-24 sm:w-28 sm:h-28 lg:w-44 lg:h-44 rounded-2xl overflow-hidden border border-slate-200 bg-white shrink-0">
                      <ResilientImage
                        src={atual.avatar}
                        alt={atual.avatarAlt}
                        fallbackTitle={atual.nome}
                        className="w-full h-full object-cover object-top"
                      />
                    </div>

                    <div>
                      <h3 className="font-display text-lg sm:text-xl font-bold text-[#0F172A]">
                        {atual.nome}
                      </h3>
                      <p className="mt-0.5 text-sm font-medium text-[#003B73]">
                        {atual.cargo}
                      </p>
                      <p className="mt-1 text-xs sm:text-sm text-slate-600">
                        {atual.empresa}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-500">
                        {atual.localizacao}
                      </p>
                    </div>
                  </div>

                  {/* Testemunho e impacto mensurável */}
                  <div className="lg:col-span-8 flex flex-col justify-between">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-slate-200">
                        <div className="flex items-center gap-2 text-xs font-medium text-slate-600">
                          <span className="font-mono-tabular font-semibold text-[#003B73]">
                            {atual.indice}.
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{atual.areaLabel}</span>
                          <span aria-hidden="true">·</span>
                          <span className="text-slate-800">{atual.servicoLabel}</span>
                        </div>

                        <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#FCD106] text-[#003B73] shrink-0">
                          <Quote className="w-4 h-4" aria-hidden="true" />
                        </span>
                      </div>

                      <blockquote className="mt-6 font-display text-lg sm:text-xl lg:text-2xl font-medium text-[#0F172A] leading-relaxed">
                        “{atual.depoimento}”
                      </blockquote>
                    </div>

                    <div className="mt-8 pt-6 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div>
                        <span className="block text-xs text-slate-500">
                          {t.testimonials.resultadoLabel}
                        </span>
                        <span className="mt-0.5 block font-mono-tabular text-sm sm:text-base font-semibold text-[#003B73]">
                          {atual.resultado}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          onSelectServiceForQuote(
                            atual.areaRelacionada,
                            atual.servicoRelacionado
                          )
                        }
                        className="inline-flex items-center gap-2 text-sm font-semibold text-[#003B73] hover:text-[#00264a] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#003B73] rounded-sm"
                      >
                        <span>{t.testimonials.ctaLabel}</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Faixa de selecção directa dos clientes no rodapé do carrossel */}
            <div
              role="tablist"
              aria-label={t.testimonials.titulo}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-slate-200 bg-white divide-y sm:divide-y-0 sm:divide-x divide-slate-200"
            >
              {depoimentos.map((item, idx) => {
                const activo = idx === activoIdx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={activo}
                    onClick={() => seleccionarIndice(idx)}
                    className={`relative px-5 py-4 text-left transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#003B73] ${
                      activo ? 'bg-[#003B73] text-white' : 'hover:bg-[#F8FAFC]'
                    }`}
                  >
                    {activo && (
                      <motion.span
                        layoutId="testimonial-tab-indicator"
                        transition={{ duration: 0.25, ease: CORPORATE_EASE }}
                        className="absolute top-0 inset-x-0 h-[3px] bg-[#FCD106]"
                        aria-hidden="true"
                      />
                    )}
                    <span
                      className={`block font-mono-tabular text-[11px] font-semibold ${
                        activo ? 'text-[#FCD106]' : 'text-slate-400'
                      }`}
                    >
                      {item.indice}.
                    </span>
                    <span
                      className={`mt-0.5 block text-sm font-semibold truncate ${
                        activo ? 'text-white' : 'text-[#0F172A]'
                      }`}
                    >
                      {item.empresa}
                    </span>
                    <span
                      className={`block text-xs truncate ${
                        activo ? 'text-slate-200' : 'text-slate-500'
                      }`}
                    >
                      {item.areaLabel}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
