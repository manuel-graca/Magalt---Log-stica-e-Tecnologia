/**
 * Secção Hero corporativa full-bleed da MAGALT (inspirada em portais industriais/logísticos de Angola).
 * Apresenta palco fotográfico panorâmico com contraste medido, painel de destaque por unidade,
 * selector interactivo das 3 divisões e faixa inferior de credenciais institucionais.
 */

import { useEffect, useState } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  MessageSquare,
  ArrowUpRight,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { COMPANY_INFO } from '../data/companyData.js';
import { useLanguage } from '../i18n/LanguageContext';
import { ResilientImage } from './ResilientImage';

const HERO_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function HeroSection() {
  const { t } = useLanguage();
  const slides = t.hero.slides;
  const [slideActivo, setSlideActivo] = useState(0);
  const [pausado, setPausado] = useState(false);

  // Avanço automático suave respeitando prefers-reduced-motion
  useEffect(() => {
    if (pausado || slides.length <= 1) return;
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const timer = window.setInterval(() => {
      setSlideActivo((prev) => (prev + 1) % slides.length);
    }, 6500);

    return () => window.clearInterval(timer);
  }, [pausado, slides.length]);

  const irParaAnterior = () => {
    setSlideActivo((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const irParaSeguinte = () => {
    setSlideActivo((prev) => (prev + 1) % slides.length);
  };

  const slideAtual = slides[slideActivo] || slides[0];

  return (
    <section
      id="inicio"
      className="relative bg-white border-b border-slate-200 overflow-hidden"
    >
      {/* Palco Panorâmico Principal com Imagem Full-Bleed e Scrim Navy */}
      <div
        className="relative bg-[#001d3b] text-white overflow-hidden"
        onMouseEnter={() => setPausado(true)}
        onMouseLeave={() => setPausado(false)}
        onFocusCapture={() => setPausado(true)}
        onBlurCapture={() => setPausado(false)}
        aria-roledescription="carousel"
        aria-label={t.hero.slideTablistAria}
      >
        {/* Fundo fotográfico animado do slide activo */}
        <div className="absolute inset-0" aria-hidden="true">
          <AnimatePresence mode="wait">
            <motion.div
              key={slideAtual.id}
              initial={{ opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.65, ease: HERO_EASE }}
              className="absolute inset-0"
            >
              <ResilientImage
                src={slideAtual.imagem}
                alt={slideAtual.imagemAlt}
                fallbackTitle={slideAtual.titulo}
                className="w-full h-full object-cover object-center"
              />
            </motion.div>
          </AnimatePresence>

          {/* Scrim direcional para contraste AA+ sobre qualquer fotografia */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, rgba(0,21,45,0.94) 0%, rgba(0,36,74,0.84) 52%, rgba(0,21,45,0.56) 100%)',
            }}
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#00152d]/90 via-transparent to-[#00152d]/30"
          />
        </div>

        {/* Conteúdo Principal do Hero */}
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-12 pb-10 sm:pt-16 sm:pb-12 lg:pt-20 lg:pb-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
            {/* Coluna esquerda: Posicionamento corporativo e acções */}
            <div className="lg:col-span-7">
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: HERO_EASE }}
                className="text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] text-[#FCD106]"
              >
                {t.hero.contexto}
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.06, ease: HERO_EASE }}
                className="mt-4 font-display font-extrabold tracking-[-0.025em] text-white leading-[1.07] max-w-2xl"
                style={{
                  fontSize: 'clamp(2.2rem, 4.1vw, 3.65rem)',
                  textWrap: 'balance',
                }}
              >
                {t.hero.titulo}
              </motion.h1>

              <div className="mt-5 h-1 w-16 bg-[#FCD106]" aria-hidden="true" />

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.12, ease: HERO_EASE }}
                className="mt-5 text-base sm:text-lg text-slate-200 leading-relaxed max-w-[58ch]"
              >
                {t.hero.subtitulo}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.18, ease: HERO_EASE }}
                className="mt-8 flex flex-wrap items-center gap-4"
              >
                <a
                  href="#areas"
                  className="inline-flex items-center justify-center gap-2.5 rounded-lg bg-[#FCD106] px-6 py-3.5 text-sm font-semibold text-[#003B73] hover:bg-[#e8bf04] active:scale-[0.99] transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#002347]"
                >
                  <span>{t.hero.ctaPrimario}</span>
                  <ArrowRight className="w-4 h-4" />
                </a>

                <a
                  href={COMPANY_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 rounded-lg border border-white/30 bg-white/[0.08] backdrop-blur-xs px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/[0.16] hover:border-white/50 active:scale-[0.99] transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FCD106]"
                >
                  <MessageSquare className="w-4 h-4 text-[#FCD106]" />
                  <span>{t.hero.ctaSecundario}</span>
                </a>
              </motion.div>
            </div>

            {/* Coluna direita: Cartão editorial de destaque da unidade em foco no slide */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-white/15 bg-[#001d3b]/80 backdrop-blur-md p-6 sm:p-7">
                <div className="flex items-center justify-between gap-4 pb-4 border-b border-white/15">
                  <div className="flex items-center gap-2 text-xs font-medium text-[#FCD106]">
                    <span className="font-mono-tabular font-semibold">
                      {slideAtual.indice}.
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{slideAtual.categoria}</span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={irParaAnterior}
                      aria-label={t.hero.slidePrev}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white/[0.06] text-white border border-white/15 hover:bg-[#FCD106] hover:text-[#003B73] hover:border-[#FCD106] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FCD106]"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={irParaSeguinte}
                      aria-label={t.hero.slideNext}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white/[0.06] text-white border border-white/15 hover:bg-[#FCD106] hover:text-[#003B73] hover:border-[#FCD106] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FCD106]"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={slideAtual.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.3, ease: HERO_EASE }}
                    className="pt-5"
                  >
                    <h2 className="font-display text-lg sm:text-xl font-bold text-white leading-snug">
                      {slideAtual.titulo}
                    </h2>
                    <p className="mt-2.5 text-sm text-slate-200 leading-relaxed">
                      {slideAtual.resumo}
                    </p>
                    <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between gap-4">
                      <a
                        href={slideAtual.ancora}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#FCD106] hover:underline whitespace-nowrap"
                      >
                        <span>{slideAtual.acaoLabel}</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                      <span className="font-mono-tabular text-xs text-slate-300">
                        {String(slideActivo + 1).padStart(2, '0')} /{' '}
                        {String(slides.length).padStart(2, '0')}
                      </span>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* Barra inferior interactiva de selecção directa por unidade de negócio */}
          <div
            role="tablist"
            aria-label={t.hero.slideTablistAria}
            className="mt-10 grid grid-cols-1 sm:grid-cols-3 rounded-xl overflow-hidden border border-white/15 bg-[#001933]/85 backdrop-blur-sm divide-y sm:divide-y-0 sm:divide-x divide-white/15"
          >
            {slides.map((slide, index) => {
              const activo = index === slideActivo;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={activo}
                  onClick={() => setSlideActivo(index)}
                  className={`relative px-5 py-3.5 text-left transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#FCD106] ${
                    activo
                      ? 'bg-[#003B73]/90 text-white'
                      : 'text-slate-300 hover:bg-white/[0.06] hover:text-white'
                  }`}
                >
                  {activo && (
                    <motion.span
                      layoutId="hero-slide-indicator"
                      transition={{ duration: 0.25, ease: HERO_EASE }}
                      className="absolute top-0 inset-x-0 h-[3px] bg-[#FCD106]"
                      aria-hidden="true"
                    />
                  )}
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono-tabular text-[11px] font-semibold text-[#FCD106]">
                      {slide.indice}.
                    </span>
                    <span className="text-xs sm:text-sm font-semibold truncate flex-1">
                      {slide.categoria}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Faixa inferior limpa de indicadores e credenciais institucionais */}
      <div className="bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 sm:py-7">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:divide-x lg:divide-slate-200">
            {t.hero.indicadoresBase.map((item, idx) => (
              <div
                key={item.rotulo}
                className={idx > 0 ? 'lg:pl-6' : ''}
              >
                <div className="font-mono-tabular text-xl sm:text-2xl font-bold text-[#003B73] tracking-tight">
                  {item.valor}
                </div>
                <div className="mt-0.5 text-xs sm:text-sm text-slate-600">
                  {item.rotulo}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
