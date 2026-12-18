/**
 * Secção Áreas de Atuação da MAGALT.
 * Combina separadores interactivos com indicador animado (layoutId), revelação no scroll
 * e Bento Grid assimétrico apresentando as soluções de Logística e TI.
 */

import { useState } from 'react';
import {
  PackageCheck,
  Truck,
  Boxes,
  Code2,
  ServerCog,
  Share2,
  ArrowRight,
  Check,
} from 'lucide-react';
import { motion } from 'motion/react';
import { useLanguage } from '../i18n/LanguageContext';
import type { AreaInteresse } from '../types/magalt';
import { ResilientImage } from './ResilientImage';
import { ScrollReveal } from './MotionPrimitives';

interface ServicesSectionProps {
  onSelectServiceForQuote: (area: AreaInteresse, service: string) => void;
}

type FiltroArea = 'Todas' | 'Serviços Logísticos' | 'Tecnologia da Informação';

const SERVICE_ICONS: Record<string, typeof PackageCheck> = {
  procurement: PackageCheck,
  transporte: Truck,
  'gestao-estoque': Boxes,
  'desenvolvimento-software': Code2,
  'manutencao-sistemas': ServerCog,
  'gestao-redes-sociais': Share2,
};

const CORPORATE_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function ServicesSection({ onSelectServiceForQuote }: ServicesSectionProps) {
  const { t } = useLanguage();
  const [filtroActivo, setFiltroActivo] = useState<FiltroArea>('Todas');
  const servicos = t.services.servicos;

  const servicosFiltrados =
    filtroActivo === 'Todas'
      ? servicos
      : servicos.filter((item) => item.area === filtroActivo);

  return (
    <section
      id="areas"
      className="bg-white border-b border-slate-200 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Cabeçalho da secção + controlo segmentado animado */}
        <ScrollReveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#003B73]">
                {t.services.etiqueta}
              </p>
              <h2
                className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A]"
                style={{ textWrap: 'balance' }}
              >
                {t.services.titulo}
              </h2>
              <p className="mt-3 text-base text-slate-600 leading-relaxed">
                {t.services.subtitulo}
              </p>
            </div>

            <div
              role="group"
              aria-label={t.services.titulo}
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#F8FAFC] border border-slate-200 rounded-xl self-start lg:self-auto"
            >
              {t.services.filtros.map((tab) => {
                const activo = filtroActivo === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setFiltroActivo(tab.id)}
                    className={`relative px-4 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#003B73] ${
                      activo ? 'text-white' : 'text-slate-600 hover:text-[#003B73]'
                    }`}
                  >
                    {activo && (
                      <motion.span
                        layoutId="services-tab-active"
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

        {/* Resumo das duas divisões operacionais */}
        <ScrollReveal delay={0.05}>
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-4">
            {t.services.divisoes.map((divisao, idx) => (
              <div
                key={divisao.id}
                className="rounded-2xl bg-[#F8FAFC] border border-slate-200 px-6 py-5 flex items-start justify-between gap-4"
              >
                <div>
                  <div className="text-xs font-mono-tabular font-semibold text-[#003B73]">
                    {t.services.divisaoPrefix} 0{idx + 1}
                  </div>
                  <h3 className="mt-1 font-display text-lg font-bold text-[#0F172A]">
                    {divisao.nome}
                  </h3>
                  <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                    {divisao.resumo}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </ScrollReveal>

        {/* Bento Grid assimétrico dos serviços com animação individual ao scroll */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {servicosFiltrados.map((servico, idx) => {
            const Icon = SERVICE_ICONS[servico.id] || PackageCheck;
            const spanClass =
              filtroActivo === 'Todas' && servico.destaque
                ? 'lg:col-span-2'
                : 'lg:col-span-1';

            return (
              <motion.article
                key={servico.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  duration: 0.5,
                  delay: (idx % 3) * 0.06,
                  ease: CORPORATE_EASE,
                }}
                className={`${spanClass} group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white hover:border-[#003B73]/50 hover:-translate-y-1 transition-all duration-200`}
              >
                <div>
                  <div className="aspect-[4/3] sm:aspect-[16/10] w-full overflow-hidden border-b border-slate-200 bg-[#F8FAFC]">
                    <ResilientImage
                      src={servico.imagem}
                      alt={servico.imagemAlt}
                      fallbackTitle={servico.titulo}
                      className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-300 ease-out"
                    />
                  </div>

                  <div className="p-6 sm:p-7">
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-2 text-xs text-slate-500">
                        <span className="font-mono-tabular font-semibold text-[#003B73]">
                          {servico.indice}.
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{servico.areaLabel}</span>
                      </div>

                      <span
                        className={`inline-flex h-9 w-9 items-center justify-center rounded-lg shrink-0 ${
                          servico.area === 'Serviços Logísticos'
                            ? 'bg-[#FCD106] text-[#003B73]'
                            : 'bg-[#003B73] text-white'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-xl font-bold text-[#0F172A]">
                      {servico.titulo}
                    </h3>

                    <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed max-w-[65ch]">
                      {servico.resumo}
                    </p>

                    <ul className="mt-5 space-y-2.5 border-t border-slate-100 pt-5">
                      {servico.entregaveis.map((entregavel) => (
                        <li
                          key={entregavel}
                          className="flex items-start gap-2.5 text-sm text-slate-700"
                        >
                          <Check
                            className="w-4 h-4 text-[#003B73] mt-0.5 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{entregavel}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="px-6 sm:px-7 pb-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() =>
                      onSelectServiceForQuote(servico.area, servico.canonicalService)
                    }
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#003B73] hover:text-[#00264a] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#003B73] rounded-sm"
                  >
                    <span>
                      {t.services.ctaPrefix} {servico.titulo}
                    </span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Metodologia de Execução em 4 Etapas */}
        <ScrollReveal delay={0.08}>
          <div className="mt-14 pt-12 border-t border-slate-200">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-[#003B73]">
                  {t.services.processoEtiqueta}
                </p>
                <h3 className="mt-1.5 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A]">
                  {t.services.processoTitulo}
                </h3>
              </div>
              <p className="text-sm text-slate-600 max-w-xl leading-relaxed">
                {t.services.processoSubtitulo}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 rounded-2xl border border-slate-200 bg-[#F8FAFC] divide-y sm:divide-y-0 sm:divide-x divide-slate-200">
              {t.services.processoPassos.map((passo) => (
                <div key={passo.indice} className="p-6 sm:p-7 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono-tabular text-lg font-bold text-[#003B73]">
                        {passo.indice}.
                      </span>
                      <span className="h-1 w-8 bg-[#FCD106]" aria-hidden="true" />
                    </div>
                    <h4 className="mt-4 font-display text-base font-bold text-[#0F172A]">
                      {passo.titulo}
                    </h4>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                      {passo.descricao}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
