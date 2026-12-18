/**
 * Secção de Carreiras, Candidaturas a Emprego e Vagas de Estágio na MAGALT.
 * Reúne oportunidades em aberto em Luanda (efectivas e estágios profissionais/curriculares)
 * e formulário funcional ligado ao endpoint POST /api/careers/apply com protocolo RH.
 */

import { useRef, useState } from 'react';
import type { FormEvent } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Briefcase,
  CheckCircle2,
  GraduationCap,
  Loader2,
  MapPin,
  MessageSquare,
  Send,
} from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData.js';
import { useLanguage } from '../i18n/LanguageContext';
import { submitCareerApplication } from '../services/api';
import type {
  ApplicationKind,
  CareerApplicationResponse,
  CareerOpportunityType,
} from '../types/magalt';
import { ScrollReveal } from './MotionPrimitives';
import { ResilientImage } from './ResilientImage';

type FiltroVaga = 'Todas' | CareerOpportunityType;

export function CareersSection() {
  const { t } = useLanguage();
  const c = t.careers;
  const f = c.form;

  const formRef = useRef<HTMLDivElement | null>(null);

  const [filtroTipo, setFiltroTipo] = useState<FiltroVaga>('Todas');
  const [tipoCandidatura, setTipoCandidatura] =
    useState<ApplicationKind>('Emprego');
  const [vagaArea, setVagaArea] = useState<string>(
    c.vagas[0]?.canonicalVaga || f.vagaEspontanea
  );
  const [nomeCompleto, setNomeCompleto] = useState('');
  const [telefone, setTelefone] = useState('');
  const [email, setEmail] = useState('');
  const [nivelAcademico, setNivelAcademico] = useState(
    f.nivelOpcoes[2] || f.nivelOpcoes[0]
  );
  const [experiencia, setExperiencia] = useState(
    f.experienciaOpcoes[2] || f.experienciaOpcoes[0]
  );
  const [portfolioCvUrl, setPortfolioCvUrl] = useState('');
  const [mensagem, setMensagem] = useState('');

  const [enviando, setEnviando] = useState(false);
  const [erro, setErro] = useState<string | null>(null);
  const [sucesso, setSucesso] = useState<CareerApplicationResponse | null>(
    null
  );

  const vagasFiltradas =
    filtroTipo === 'Todas'
      ? c.vagas
      : c.vagas.filter((v) => v.tipo === filtroTipo);

  const handleSeleccionarVaga = (
    canonicalVaga: string,
    tipo: CareerOpportunityType
  ) => {
    setVagaArea(canonicalVaga);
    setTipoCandidatura(
      tipo === 'Estágio' ? 'Estágio Profissional' : 'Emprego'
    );
    setSucesso(null);
    setErro(null);
    if (formRef.current) {
      formRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  };

  const handleCandidaturaEspontanea = () => {
    setVagaArea(f.vagaEspontanea);
    setSucesso(null);
    setErro(null);
    if (formRef.current) {
      formRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  };

  const validarFormulario = (): string | null => {
    if (nomeCompleto.trim().length < 3) {
      return f.errNome;
    }
    const telLimpo = telefone.trim().replace(/[\s\-()]/g, '');
    if (!/^\+?[0-9]{8,15}$/.test(telLimpo)) {
      return f.errTelefone;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      return f.errEmail;
    }
    const cvUrlLimpo = portfolioCvUrl.trim();
    if (cvUrlLimpo) {
      try {
        const parsed = new URL(cvUrlLimpo);
        if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
          return f.errCvUrl;
        }
      } catch {
        return f.errCvUrl;
      }
    }
    if (mensagem.trim().length < 15) {
      return f.errMensagem;
    }
    return null;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErro(null);

    const erroValidacao = validarFormulario();
    if (erroValidacao) {
      setErro(erroValidacao);
      return;
    }

    setEnviando(true);
    try {
      const resposta = await submitCareerApplication({
        tipo_candidatura: tipoCandidatura,
        vaga_area: vagaArea,
        nome_completo: nomeCompleto.trim(),
        telefone: telefone.trim(),
        email: email.trim(),
        nivel_academico: nivelAcademico,
        experiencia,
        portfolio_cv_url: portfolioCvUrl.trim(),
        mensagem: mensagem.trim(),
      });
      setSucesso(resposta);
    } catch (err) {
      setErro(err instanceof Error ? err.message : f.errGenerico);
    } finally {
      setEnviando(false);
    }
  };

  const handleNovaCandidatura = () => {
    setSucesso(null);
    setErro(null);
    setNomeCompleto('');
    setTelefone('');
    setEmail('');
    setPortfolioCvUrl('');
    setMensagem('');
  };

  return (
    <section
      id="carreiras"
      className="bg-white border-b border-slate-200 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Bloco editorial superior: Equipa MAGALT & Proposta de Carreira */}
        <ScrollReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 min-h-[260px]">
              <ResilientImage
                src={c.imagem}
                alt={c.imagemAlt}
                fallbackTitle={c.titulo}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="lg:col-span-6 flex flex-col justify-between py-1">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-[#003B73]">
                  {c.etiqueta}
                </p>
                <h2
                  className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A]"
                  style={{ textWrap: 'balance' }}
                >
                  {c.titulo}
                </h2>
                <p className="mt-3 text-base text-slate-600 leading-relaxed">
                  {c.subtitulo}
                </p>

                <div className="mt-6 pt-5 border-t border-slate-200">
                  <h3 className="font-display text-sm font-bold text-[#003B73]">
                    {c.beneficiosTitulo}
                  </h3>
                  <ul className="mt-3 space-y-2.5 text-sm text-slate-700">
                    {c.beneficios.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 rounded-full bg-[#FCD106] shrink-0"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 pt-4 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleCandidaturaEspontanea}
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] rounded-lg border border-[#003B73] bg-white px-5 py-2.5 text-sm font-semibold text-[#003B73] hover:bg-[#003B73] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>{c.espontaneaBtn}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Área interactiva: Vagas de Emprego / Estágio + Formulário de Candidatura */}
        <div className="mt-14 pt-10 border-t border-slate-200">
          {/* Filtro entre Emprego e Estágios */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <div
              role="tablist"
              aria-label={c.titulo}
              className="inline-flex flex-wrap items-center gap-1.5 rounded-xl bg-[#F8FAFC] border border-slate-200 p-1.5"
            >
              {c.filtros.map((filtro) => {
                const ativo = filtroTipo === filtro.id;
                return (
                  <button
                    key={filtro.id}
                    type="button"
                    role="tab"
                    aria-selected={ativo}
                    onClick={() => setFiltroTipo(filtro.id)}
                    className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                      ativo
                        ? 'bg-[#003B73] text-white shadow-sm'
                        : 'text-slate-600 hover:text-[#003B73] hover:bg-white'
                    }`}
                  >
                    {filtro.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Lista de Oportunidades (Emprego & Estágio) */}
            <div className="lg:col-span-7 space-y-4">
              {vagasFiltradas.map((vaga) => {
                const selecionada = vagaArea === vaga.canonicalVaga;
                const ehEstagio = vaga.tipo === 'Estágio';
                return (
                  <article
                    key={vaga.id}
                    className={`rounded-xl border p-6 transition-all duration-150 ${
                      selecionada
                        ? 'border-[#003B73] bg-[#F8FAFC]'
                        : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                      <div>
                        {/* Metadados limpos sem pílulas */}
                        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                          <span className="font-mono-tabular font-semibold text-[#003B73]">
                            {vaga.codigo}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="inline-flex items-center gap-1 font-medium text-[#003B73]">
                            {ehEstagio ? (
                              <GraduationCap
                                className="w-3.5 h-3.5"
                                aria-hidden="true"
                              />
                            ) : (
                              <Briefcase
                                className="w-3.5 h-3.5"
                                aria-hidden="true"
                              />
                            )}
                            <span>{vaga.tipoLabel}</span>
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{vaga.departamento}</span>
                        </div>

                        <h3 className="mt-2 font-display text-lg font-bold text-[#0F172A]">
                          {vaga.titulo}
                        </h3>

                        <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500">
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>{vaga.localizacao}</span>
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{vaga.modalidade}</span>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          handleSeleccionarVaga(vaga.canonicalVaga, vaga.tipo)
                        }
                        className={`inline-flex items-center justify-center gap-1.5 min-h-[40px] rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          selecionada
                            ? 'bg-[#003B73] text-white'
                            : 'bg-[#FCD106] text-[#003B73] hover:bg-[#e8bf04]'
                        }`}
                      >
                        <span>{c.candidatarBtn}</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>

                    <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                      {vaga.resumo}
                    </p>

                    <div className="mt-4 pt-3 border-t border-slate-100">
                      <p className="text-xs font-semibold text-slate-700">
                        {c.requisitosLabel}:
                      </p>
                      <ul className="mt-1.5 space-y-1 text-xs text-slate-600">
                        {vaga.requisitos.map((req) => (
                          <li key={req} className="flex items-start gap-2">
                            <span
                              aria-hidden="true"
                              className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#003B73]/60 shrink-0"
                            />
                            <span>{req}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Formulário de Submissão de Candidatura (Emprego & Estágio) */}
            <div
              ref={formRef}
              className="lg:col-span-5 lg:sticky lg:top-24 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-7"
            >
              <div className="pb-4 mb-5 border-b border-slate-200">
                <h3 className="font-display text-xl font-bold text-[#003B73]">
                  {f.titulo}
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-slate-600">
                  {f.subtitulo}
                </p>
              </div>

              {sucesso ? (
                <div
                  role="status"
                  className="rounded-xl border border-emerald-200 bg-white p-6"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="w-6 h-6 text-emerald-700 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <h4 className="font-display text-base font-bold text-[#0F172A]">
                        {f.sucessoTitulo}
                      </h4>
                      <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                        {sucesso.mensagem}
                      </p>
                      <div className="mt-4 rounded-lg bg-[#F8FAFC] border border-slate-200 px-3.5 py-2.5 text-xs text-slate-700">
                        <span className="text-slate-500">{f.protocoloLabel} </span>
                        <span className="font-mono-tabular font-semibold text-[#003B73]">
                          {sucesso.protocolo}
                        </span>
                      </div>
                      <div className="mt-5 flex flex-wrap gap-2.5">
                        <a
                          href={`${COMPANY_INFO.whatsappUrl}?text=${encodeURIComponent(
                            `Olá RH MAGALT, submeti a candidatura ${sucesso.protocolo} (${tipoCandidatura} - ${vagaArea}). Nome: ${nomeCompleto}.`
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-lg bg-[#003B73] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#002a54] transition-colors whitespace-nowrap"
                        >
                          <MessageSquare className="w-3.5 h-3.5" />
                          <span>{f.whatsappRhBtn}</span>
                        </a>
                        <button
                          type="button"
                          onClick={handleNovaCandidatura}
                          className="inline-flex items-center rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
                        >
                          {f.novaCandidaturaBtn}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  {erro && (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs sm:text-sm text-red-800"
                    >
                      <AlertCircle
                        className="w-4 h-4 mt-0.5 shrink-0 text-red-600"
                        aria-hidden="true"
                      />
                      <span>{erro}</span>
                    </div>
                  )}

                  <div>
                    <label
                      htmlFor="career-tipo"
                      className="block text-xs font-semibold uppercase tracking-wide text-slate-700 mb-1"
                    >
                      {f.tipoLabel}
                    </label>
                    <select
                      id="career-tipo"
                      value={tipoCandidatura}
                      onChange={(e) =>
                        setTipoCandidatura(e.target.value as ApplicationKind)
                      }
                      className="w-full min-h-[42px] rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-[#0F172A] focus:border-[#003B73] focus:outline-none focus:ring-2 focus:ring-[#003B73]/20"
                    >
                      {f.tiposOpcoes.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="career-vaga"
                      className="block text-xs font-semibold uppercase tracking-wide text-slate-700 mb-1"
                    >
                      {f.vagaLabel}
                    </label>
                    <select
                      id="career-vaga"
                      value={vagaArea}
                      onChange={(e) => setVagaArea(e.target.value)}
                      className="w-full min-h-[42px] rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-[#0F172A] focus:border-[#003B73] focus:outline-none focus:ring-2 focus:ring-[#003B73]/20"
                    >
                      {c.vagas.map((v) => (
                        <option key={v.id} value={v.canonicalVaga}>
                          {v.codigo} · {v.titulo}
                        </option>
                      ))}
                      <option value={f.vagaEspontanea}>
                        {f.vagaEspontanea}
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="career-nome"
                      className="block text-xs font-semibold uppercase tracking-wide text-slate-700 mb-1"
                    >
                      {f.nomeLabel}
                    </label>
                    <input
                      id="career-nome"
                      type="text"
                      required
                      value={nomeCompleto}
                      onChange={(e) => setNomeCompleto(e.target.value)}
                      placeholder={f.nomePlaceholder}
                      className="w-full min-h-[42px] rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#003B73] focus:outline-none focus:ring-2 focus:ring-[#003B73]/20"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label
                        htmlFor="career-tel"
                        className="block text-xs font-semibold uppercase tracking-wide text-slate-700 mb-1"
                      >
                        {f.telefoneLabel}
                      </label>
                      <input
                        id="career-tel"
                        type="tel"
                        required
                        value={telefone}
                        onChange={(e) => setTelefone(e.target.value)}
                        placeholder={f.telefonePlaceholder}
                        className="w-full min-h-[42px] rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#003B73] focus:outline-none focus:ring-2 focus:ring-[#003B73]/20"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="career-email"
                        className="block text-xs font-semibold uppercase tracking-wide text-slate-700 mb-1"
                      >
                        {f.emailLabel}
                      </label>
                      <input
                        id="career-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder={f.emailPlaceholder}
                        className="w-full min-h-[42px] rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#003B73] focus:outline-none focus:ring-2 focus:ring-[#003B73]/20"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label
                        htmlFor="career-nivel"
                        className="block text-xs font-semibold uppercase tracking-wide text-slate-700 mb-1"
                      >
                        {f.nivelLabel}
                      </label>
                      <select
                        id="career-nivel"
                        value={nivelAcademico}
                        onChange={(e) => setNivelAcademico(e.target.value)}
                        className="w-full min-h-[42px] rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-[#0F172A] focus:border-[#003B73] focus:outline-none focus:ring-2 focus:ring-[#003B73]/20"
                      >
                        {f.nivelOpcoes.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="career-exp"
                        className="block text-xs font-semibold uppercase tracking-wide text-slate-700 mb-1"
                      >
                        {f.experienciaLabel}
                      </label>
                      <select
                        id="career-exp"
                        value={experiencia}
                        onChange={(e) => setExperiencia(e.target.value)}
                        className="w-full min-h-[42px] rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-[#0F172A] focus:border-[#003B73] focus:outline-none focus:ring-2 focus:ring-[#003B73]/20"
                      >
                        {f.experienciaOpcoes.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="career-cv"
                      className="block text-xs font-semibold uppercase tracking-wide text-slate-700 mb-1"
                    >
                      {f.cvLabel}
                    </label>
                    <input
                      id="career-cv"
                      type="url"
                      value={portfolioCvUrl}
                      onChange={(e) => setPortfolioCvUrl(e.target.value)}
                      placeholder={f.cvPlaceholder}
                      className="w-full min-h-[42px] rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#003B73] focus:outline-none focus:ring-2 focus:ring-[#003B73]/20"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="career-msg"
                      className="block text-xs font-semibold uppercase tracking-wide text-slate-700 mb-1"
                    >
                      {f.mensagemLabel}
                    </label>
                    <textarea
                      id="career-msg"
                      rows={3}
                      required
                      value={mensagem}
                      onChange={(e) => setMensagem(e.target.value)}
                      placeholder={f.mensagemPlaceholder}
                      className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#003B73] focus:outline-none focus:ring-2 focus:ring-[#003B73]/20"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={enviando}
                    className="w-full inline-flex items-center justify-center gap-2 min-h-[44px] rounded-lg bg-[#FCD106] px-5 py-3 text-sm font-semibold text-[#003B73] hover:bg-[#e8bf04] disabled:opacity-60 transition-colors cursor-pointer"
                  >
                    {enviando ? (
                      <>
                        <Loader2
                          className="w-4 h-4 animate-spin"
                          aria-hidden="true"
                        />
                        <span>{f.enviandoBtn}</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" aria-hidden="true" />
                        <span>{f.enviarBtn}</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
