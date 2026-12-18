/**
 * Secção de Perguntas Frequentes (FAQ) da MAGALT.
 * Apresenta um componente de acordeão acessível com filtro por área
 * (Serviços Logísticos e Tecnologia da Informação) e transição suave.
 */

import { useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useLanguage } from '../i18n/LanguageContext';
import { ScrollReveal } from './MotionPrimitives';

type FiltroFaq = 'Todas' | 'Serviços Logísticos' | 'Tecnologia da Informação';

const CORPORATE_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function FaqSection() {
  const { t } = useLanguage();
  const itens = t.faq.itens;
  const [filtroActivo, setFiltroActivo] = useState<FiltroFaq>('Todas');
  const [abertoId, setAbertoId] = useState<string>(itens[0]?.id || '');

  const itensFiltrados =
    filtroActivo === 'Todas'
      ? itens
      : itens.filter((item) => item.categoria === filtroActivo);

  const handleToggle = (id: string) => {
    setAbertoId((prev) => (prev === id ? '' : id));
  };

  const handleFilterChange = (novoFiltro: FiltroFaq) => {
    setFiltroActivo(novoFiltro);
    const primeiroDaLista =
      novoFiltro === 'Todas'
        ? itens[0]
        : itens.find((item) => item.categoria === novoFiltro);
    if (primeiroDaLista) {
      setAbertoId(primeiroDaLista.id);
    }
  };

  return (
    <section
      id="faq"
      className="bg-[#F8FAFC] border-b border-slate-200 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Coluna esquerda: Cabeçalho editorial e filtro de categorias */}
          <ScrollReveal className="lg:col-span-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#003B73]">
                {t.faq.etiqueta}
              </p>
              <h2
                className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A]"
                style={{ textWrap: 'balance' }}
              >
                {t.faq.titulo}
              </h2>
              <div className="mt-4 h-1 w-14 bg-[#FCD106]" aria-hidden="true" />
              <p className="mt-5 text-base text-slate-600 leading-relaxed max-w-[52ch]">
                {t.faq.subtitulo}
              </p>

              <div
                role="group"
                aria-label={t.faq.titulo}
                className="mt-7 inline-flex flex-wrap items-center gap-1 p-1 bg-white border border-slate-200 rounded-xl"
              >
                {t.faq.filtros.map((tab) => {
                  const activo = filtroActivo === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => handleFilterChange(tab.id)}
                      className={`relative px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#003B73] ${
                        activo
                          ? 'text-white'
                          : 'text-slate-600 hover:text-[#003B73]'
                      }`}
                    >
                      {activo && (
                        <motion.span
                          layoutId="faq-tab-active"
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

              <div className="mt-8 pt-6 border-t border-slate-200">
                <p className="text-sm text-slate-600">
                  {t.faq.duvidaTexto}
                </p>
                <a
                  href="#contactos"
                  className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-[#003B73] hover:text-[#00264a] transition-colors whitespace-nowrap"
                >
                  <span>{t.faq.falarEquipa}</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </ScrollReveal>

          {/* Coluna direita: Lista de Acordeão */}
          <ScrollReveal delay={0.06} className="lg:col-span-7">
            <div className="space-y-3">
              {itensFiltrados.map((item) => {
                const aberto = abertoId === item.id;
                const painelId = `faq-panel-${item.id}`;
                const botaoId = `faq-button-${item.id}`;

                return (
                  <div
                    key={item.id}
                    className={`rounded-2xl border transition-colors duration-150 bg-white ${
                      aberto
                        ? 'border-[#003B73]'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <h3>
                      <button
                        id={botaoId}
                        type="button"
                        aria-expanded={aberto}
                        aria-controls={painelId}
                        onClick={() => handleToggle(item.id)}
                        className="w-full flex items-start justify-between gap-4 text-left px-6 py-5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#003B73] rounded-2xl"
                      >
                        <div className="pr-2">
                          <div className="flex items-center gap-2 text-xs text-slate-500">
                            <span className="font-mono-tabular font-semibold text-[#003B73]">
                              {item.indice}.
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{item.categoriaLabel}</span>
                          </div>
                          <span className="mt-1.5 block font-display text-base sm:text-lg font-bold text-[#0F172A] leading-snug">
                            {item.pergunta}
                          </span>
                        </div>

                        <span
                          className={`mt-1 inline-flex h-8 w-8 items-center justify-center rounded-lg border shrink-0 transition-colors duration-150 ${
                            aberto
                              ? 'bg-[#FCD106] border-[#FCD106] text-[#003B73]'
                              : 'bg-[#F8FAFC] border-slate-200 text-slate-600'
                          }`}
                        >
                          <ChevronDown
                            className={`w-4 h-4 transition-transform duration-200 ${
                              aberto ? 'rotate-180' : 'rotate-0'
                            }`}
                            aria-hidden="true"
                          />
                        </span>
                      </button>
                    </h3>

                    <AnimatePresence initial={false}>
                      {aberto && (
                        <motion.div
                          id={painelId}
                          role="region"
                          aria-labelledby={botaoId}
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.24, ease: CORPORATE_EASE }}
                          className="overflow-hidden"
                        >
                          <div className="px-6 pb-6 pt-1 border-t border-slate-100">
                            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed max-w-[68ch]">
                              {item.resposta}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
