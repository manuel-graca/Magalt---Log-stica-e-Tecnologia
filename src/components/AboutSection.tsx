/**
 * Secção Sobre a MAGALT (Identidade Corporativa).
 * Suporta PT, EN e FR com revelação suave ao scroll e detalhe dinâmico nos Valores.
 */

import { useState } from 'react';
import {
  Compass,
  Target,
  ShieldCheck,
  Lightbulb,
  Eye,
  Award,
  Sprout,
  Factory,
  Truck,
  Building2,
  Landmark,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useLanguage } from '../i18n/LanguageContext';
import { ScrollReveal, StaggerCard, StaggerGrid } from './MotionPrimitives';

const VALOR_ICONS: Record<string, typeof ShieldCheck> = {
  comprometimento: ShieldCheck,
  inovacao: Lightbulb,
  transparencia: Eye,
  excelencia: Award,
  sustentabilidade: Sprout,
};

const SETOR_ICONS: Record<string, typeof Factory> = {
  'industria-energia': Factory,
  'comercio-distribuicao': Truck,
  'construcao-infraestrutura': Building2,
  'servicos-banca': Landmark,
};

export function AboutSection() {
  const { t } = useLanguage();
  const valores = t.about.valores;
  const [valorActivoId, setValorActivoId] = useState<string>(valores[0].id);

  const valorSelecionado =
    valores.find((v) => v.id === valorActivoId) || valores[0];

  return (
    <section
      id="sobre"
      className="bg-[#F8FAFC] border-b border-slate-200 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Cabeçalho e Apresentação Institucional */}
        <ScrollReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-4">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#003B73]">
                {t.about.etiqueta}
              </p>
              <h2
                className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A]"
                style={{ textWrap: 'balance' }}
              >
                {t.about.secaoTitulo}
              </h2>
              <div className="mt-4 h-1 w-14 bg-[#FCD106]" aria-hidden="true" />
            </div>

            <div className="lg:col-span-8">
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed max-w-[72ch]">
                {t.about.apresentacao}
              </p>
            </div>
          </div>
        </ScrollReveal>

        {/* Missão (contraste Navy) e Visão (Branco limpo) */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          <ScrollReveal delay={0.04} className="flex">
            <article className="flex flex-col justify-between w-full rounded-2xl bg-[#003B73] text-white border border-[#002e5c] p-7 sm:p-9">
              <div>
                <div className="flex items-center justify-between gap-4 pb-4 border-b border-white/15">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#FCD106] text-[#003B73]">
                      <Target className="w-5 h-5" />
                    </span>
                    <h3 className="font-display text-xl font-bold text-white">
                      {t.about.missaoTitulo}
                    </h3>
                  </div>
                  <span className="font-mono-tabular text-xs font-medium text-[#FCD106]">
                    01
                  </span>
                </div>
                <p className="mt-5 text-base text-slate-100 leading-relaxed">
                  {t.about.missao}
                </p>
              </div>
            </article>
          </ScrollReveal>

          <ScrollReveal delay={0.12} className="flex">
            <article className="flex flex-col justify-between w-full rounded-2xl bg-white border border-slate-200 p-7 sm:p-9">
              <div>
                <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-100">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#003B73] text-white">
                      <Compass className="w-5 h-5" />
                    </span>
                    <h3 className="font-display text-xl font-bold text-[#003B73]">
                      {t.about.visaoTitulo}
                    </h3>
                  </div>
                  <span className="font-mono-tabular text-xs font-medium text-slate-400">
                    02
                  </span>
                </div>
                <p className="mt-5 text-base text-slate-700 leading-relaxed">
                  {t.about.visao}
                </p>
              </div>
            </article>
          </ScrollReveal>
        </div>

        {/* Setores Atendidos em Angola (inspirado no posicionamento sectorial corporativo) */}
        <div className="mt-14 pt-12 border-t border-slate-200">
          <ScrollReveal>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-[#003B73]">
                  {t.about.setoresEtiqueta}
                </p>
                <h3 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-[#0F172A]">
                  {t.about.setoresTitulo}
                </h3>
              </div>
              <p className="text-sm text-slate-600 max-w-xl">
                {t.about.setoresSubtitulo}
              </p>
            </div>
          </ScrollReveal>

          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
            {t.about.setores.map((setor) => {
              const SetorIcon = SETOR_ICONS[setor.id] || Factory;
              return (
                <StaggerCard key={setor.id} className="flex">
                  <div className="w-full rounded-2xl bg-white border border-slate-200 p-6 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#F8FAFC] border border-slate-200 text-[#003B73]">
                          <SetorIcon className="w-4 h-4" aria-hidden="true" />
                        </span>
                        <span className="font-mono-tabular text-xs font-semibold text-slate-400">
                          {setor.indice}
                        </span>
                      </div>
                      <h4 className="mt-4 font-display text-base font-bold text-[#003B73]">
                        {setor.titulo}
                      </h4>
                      <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                        {setor.descricao}
                      </p>
                    </div>
                  </div>
                </StaggerCard>
              );
            })}
          </StaggerGrid>
        </div>

        {/* Valores Corporativos */}
        <div className="mt-14">
          <ScrollReveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
              <div>
                <h3 className="font-display text-2xl font-bold tracking-tight text-[#0F172A]">
                  {t.about.valoresTitulo}
                </h3>
                <p className="mt-1 text-sm text-slate-600">
                  {t.about.valoresSubtitulo}
                </p>
              </div>
            </div>
          </ScrollReveal>

          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-stretch">
            {valores.map((valor) => {
              const Icon = VALOR_ICONS[valor.id] || ShieldCheck;
              const activo = valor.id === valorActivoId;

              return (
                <StaggerCard key={valor.id} className="flex">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activo}
                    onClick={() => setValorActivoId(valor.id)}
                    className={`group w-full flex flex-col justify-between text-left rounded-2xl p-5 border transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#003B73] ${
                      activo
                        ? 'bg-[#003B73] text-white border-[#003B73] -translate-y-0.5'
                        : 'bg-white text-[#0F172A] border-slate-200 hover:border-[#003B73]/50 hover:-translate-y-0.5'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`inline-flex h-9 w-9 items-center justify-center rounded-lg transition-colors ${
                            activo
                              ? 'bg-[#FCD106] text-[#003B73]'
                              : 'bg-[#F8FAFC] text-[#003B73] border border-slate-200'
                          }`}
                        >
                          <Icon className="w-4 h-4" />
                        </span>
                        <span
                          className={`font-mono-tabular text-xs font-semibold ${
                            activo ? 'text-[#FCD106]' : 'text-slate-400'
                          }`}
                        >
                          {valor.indice}
                        </span>
                      </div>

                      <h4
                        className={`mt-4 font-display text-base font-bold ${
                          activo ? 'text-white' : 'text-[#003B73]'
                        }`}
                      >
                        {valor.titulo}
                      </h4>

                      <p
                        className={`mt-2 text-sm leading-relaxed ${
                          activo ? 'text-slate-100' : 'text-slate-600'
                        }`}
                      >
                        {valor.descricao}
                      </p>
                    </div>

                    <span
                      className={`mt-4 pt-3 border-t text-xs font-medium ${
                        activo
                          ? 'border-white/15 text-[#FCD106]'
                          : 'border-slate-100 text-slate-500 group-hover:text-[#003B73]'
                      }`}
                    >
                      {activo ? t.about.valorDestaque : t.about.valorVerAplicacao}
                    </span>
                  </button>
                </StaggerCard>
              );
            })}
          </StaggerGrid>

          <div
            role="tabpanel"
            className="mt-4 rounded-2xl bg-white border border-slate-200 px-6 py-5 min-h-[92px] flex items-center"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={`${valorSelecionado.id}-${valorSelecionado.titulo}`}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              >
                <span className="font-mono-tabular text-xs font-semibold text-[#003B73]">
                  {t.about.principioPrefix} {valorSelecionado.indice} · {valorSelecionado.titulo}
                </span>
                <p className="mt-1 text-sm sm:text-base text-slate-700 leading-relaxed">
                  {valorSelecionado.aplicacaoPratica}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
