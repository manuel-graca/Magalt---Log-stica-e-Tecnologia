/**
 * Secção Academia Profissional da MAGALT.
 * Palco editorial de alto contraste com filtros animados (layoutId),
 * entrada sequencial ao scroll e imagem dedicada para cada formação.
 */

import { useState } from 'react';
import { GraduationCap, Clock, MapPin, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { useLanguage } from '../i18n/LanguageContext';
import type { AreaInteresse } from '../types/magalt';
import { ResilientImage } from './ResilientImage';
import { ScrollReveal } from './MotionPrimitives';

interface AcademySectionProps {
  onPreRegisterCourse: (area: AreaInteresse, courseTitle: string) => void;
}

type CategoriaCurso =
  | 'Todas'
  | 'Logística & Supply Chain'
  | 'Tecnologia & Sistemas'
  | 'Competências Corporativas';

const CORPORATE_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function AcademySection({ onPreRegisterCourse }: AcademySectionProps) {
  const { t } = useLanguage();
  const [categoriaActiva, setCategoriaActiva] = useState<CategoriaCurso>('Todas');
  const cursos = t.academy.cursos;

  const cursosFiltrados =
    categoriaActiva === 'Todas'
      ? cursos
      : cursos.filter((curso) => curso.categoria === categoriaActiva);

  return (
    <section
      id="academia"
      className="bg-[#003B73] text-white border-b border-[#00284f] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Cabeçalho da Academia Profissional */}
        <ScrollReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-widest text-[#FCD106]">
                <GraduationCap className="w-4 h-4" aria-hidden="true" />
                <span>{t.academy.etiqueta}</span>
              </div>
              <h2
                className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white"
                style={{ textWrap: 'balance' }}
              >
                {t.academy.titulo}
              </h2>
              <p className="mt-4 text-base sm:text-lg text-slate-200 leading-relaxed max-w-[65ch]">
                {t.academy.descricao}
              </p>
            </div>

            <div className="lg:col-span-5 flex lg:justify-end">
              <button
                type="button"
                onClick={() =>
                  onPreRegisterCourse(
                    'Academia Profissional',
                    t.academy.inCompanyCanonicalService
                  )
                }
                className="inline-flex items-center justify-center gap-2.5 rounded-lg bg-[#FCD106] px-6 py-3.5 text-sm font-semibold text-[#003B73] hover:bg-[#e8bf04] active:scale-[0.99] transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>{t.academy.inCompanyCta}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </ScrollReveal>

        {/* Barra de filtros animada do catálogo de cursos */}
        <ScrollReveal delay={0.05}>
          <div
            role="group"
            aria-label={t.academy.titulo}
            className="mt-10 flex flex-wrap items-center gap-2 border-b border-white/15 pb-6"
          >
            {t.academy.categorias.map((cat) => {
              const activo = categoriaActiva === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCategoriaActiva(cat.id)}
                  className={`relative px-4 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FCD106] ${
                    activo
                      ? 'text-[#003B73] font-semibold'
                      : 'bg-white/[0.06] text-slate-200 hover:bg-white/[0.12] hover:text-white'
                  }`}
                >
                  {activo && (
                    <motion.span
                      layoutId="academy-tab-active"
                      transition={{ duration: 0.24, ease: CORPORATE_EASE }}
                      className="absolute inset-0 rounded-lg bg-[#FCD106]"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{cat.label}</span>
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        {/* Catálogo de Programas com animação ao scroll */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {cursosFiltrados.map((curso, idx) => (
            <motion.article
              key={curso.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{
                duration: 0.5,
                delay: (idx % 3) * 0.06,
                ease: CORPORATE_EASE,
              }}
              className="group flex flex-col justify-between overflow-hidden rounded-2xl bg-white text-[#0F172A] border border-white/10 hover:-translate-y-1 transition-transform duration-200"
            >
              <div>
                <div className="aspect-[4/3] w-full overflow-hidden border-b border-slate-200 bg-slate-100">
                  <ResilientImage
                    src={curso.imagem}
                    alt={curso.imagemAlt}
                    fallbackTitle={curso.titulo}
                    className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-300 ease-out"
                  />
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <span className="font-mono-tabular font-semibold text-[#003B73]">
                      {curso.codigo}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="truncate">{curso.categoriaLabel}</span>
                  </div>

                  <h3 className="mt-3 font-display text-lg font-bold text-[#003B73] leading-snug">
                    {curso.titulo}
                  </h3>

                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                    {curso.descricao}
                  </p>

                  <dl className="mt-5 pt-4 border-t border-slate-100 space-y-2 text-xs text-slate-600">
                    <div className="flex items-center gap-2">
                      <Clock className="w-3.5 h-3.5 text-[#003B73] shrink-0" aria-hidden="true" />
                      <dt className="sr-only">{curso.cargaHoraria}</dt>
                      <dd className="font-mono-tabular font-medium text-slate-700">
                        {curso.cargaHoraria}
                      </dd>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5 text-[#003B73] shrink-0" aria-hidden="true" />
                      <dt className="sr-only">{curso.modalidade}</dt>
                      <dd>{curso.modalidade}</dd>
                    </div>
                    <div className="pt-1 text-slate-500">
                      {t.academy.publicoAlvoPrefix}{' '}
                      <span className="text-slate-700">{curso.publicoAlvo}</span>
                    </div>
                  </dl>
                </div>
              </div>

              <div className="px-6 pb-6 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() =>
                    onPreRegisterCourse('Academia Profissional', curso.canonicalService)
                  }
                  className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#F8FAFC] border border-slate-200 px-4 py-2.5 text-sm font-semibold text-[#003B73] hover:bg-[#003B73] hover:text-white hover:border-[#003B73] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#003B73]"
                >
                  <span>{t.academy.preInscricaoBtn}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
