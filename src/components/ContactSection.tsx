/**
 * Secção funcional de Cotação e Contacto Inteligente.
 * Reúne canais directos da MAGALT (Luanda, WhatsApp, E-mail) e o formulário
 * integrado ao Back-end, além de um painel de consulta de leads e candidaturas
 * protegido por credencial administrativa em memória (setup inicial + Bearer).
 */

import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import {
  Phone,
  Mail,
  MapPin,
  MessageSquare,
  Lock,
  ChevronDown,
  ChevronUp,
  Loader2,
  AlertCircle,
  LogOut,
  ExternalLink,
} from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData.js';
import { useLanguage } from '../i18n/LanguageContext';
import {
  fetchCareerApplications,
  fetchLeads,
  getAdminStatus,
  loginAdmin,
  setupAdminPasscode,
} from '../services/api';
import type {
  AreaInteresse,
  CareerApplicationRecord,
  LeadRecord,
} from '../types/magalt';
import { QuoteFormFields } from './QuoteFormFields';
import { ScrollReveal } from './MotionPrimitives';

interface ContactSectionProps {
  selectedArea: AreaInteresse;
  selectedService: string;
  prefillDescription?: string;
}

function isSafeExternalUrl(url: string | undefined): string | null {
  if (!url) return null;
  try {
    const parsed = new URL(url);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

export function ContactSection({
  selectedArea,
  selectedService,
  prefillDescription = '',
}: ContactSectionProps) {
  const { t, language } = useLanguage();
  const [adminAberto, setAdminAberto] = useState(false);
  const [adminMode, setAdminMode] = useState<'env' | 'claimed' | 'unclaimed' | null>(null);
  const [passcodeInput, setPasscodeInput] = useState('');
  const [confirmPasscodeInput, setConfirmPasscodeInput] = useState('');
  const [authToken, setAuthToken] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'leads' | 'careers'>('leads');

  const [leads, setLeads] = useState<LeadRecord[] | null>(null);
  const [careers, setCareers] = useState<CareerApplicationRecord[] | null>(null);
  const [carregandoRegistos, setCarregandoRegistos] = useState(false);
  const [erroAdmin, setErroAdmin] = useState<string | null>(null);

  const dateLocale =
    language === 'en' ? 'en-GB' : language === 'fr' ? 'fr-FR' : 'pt-AO';

  useEffect(() => {
    if (!adminAberto) return;
    let cancelled = false;
    getAdminStatus()
      .then((status) => {
        if (!cancelled) {
          setAdminMode(status.mode);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setAdminMode('env');
        }
      });
    return () => {
      cancelled = true;
    };
  }, [adminAberto]);

  const carregarDadosProtegidos = async (token: string) => {
    const [listaLeads, listaCareers] = await Promise.all([
      fetchLeads(token),
      fetchCareerApplications(token),
    ]);
    setLeads(listaLeads);
    setCareers(listaCareers);
  };

  const handleAdminSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const codigo = passcodeInput.trim();

    if (adminMode === 'unclaimed') {
      if (codigo.length < 10) {
        setErroAdmin(t.contact.adminPasscodeLengthErr);
        return;
      }
      if (codigo !== confirmPasscodeInput.trim()) {
        setErroAdmin(t.contact.adminPasscodeMismatchErr);
        return;
      }
    } else if (!codigo) {
      setErroAdmin(t.contact.adminKeyRequired);
      return;
    }

    setCarregandoRegistos(true);
    setErroAdmin(null);
    try {
      const { token } =
        adminMode === 'unclaimed'
          ? await setupAdminPasscode(codigo)
          : await loginAdmin(codigo);

      setAuthToken(token);
      setAdminMode((prev) => (prev === 'unclaimed' ? 'claimed' : prev));
      setPasscodeInput('');
      setConfirmPasscodeInput('');
      await carregarDadosProtegidos(token);
    } catch (err) {
      setLeads(null);
      setCareers(null);
      setErroAdmin(
        err instanceof Error ? err.message : t.contact.form.errGenerico
      );
    } finally {
      setCarregandoRegistos(false);
    }
  };

  const handleLogoutAdmin = () => {
    setAuthToken(null);
    setLeads(null);
    setCareers(null);
    setPasscodeInput('');
    setConfirmPasscodeInput('');
    setErroAdmin(null);
  };

  return (
    <section
      id="contactos"
      className="bg-white border-b border-slate-200 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Coluna esquerda: Canais institucionais directos */}
          <ScrollReveal className="lg:col-span-5 flex">
            <div className="w-full flex flex-col justify-between rounded-2xl bg-[#F8FAFC] border border-slate-200 p-7 sm:p-8">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-[#003B73]">
                  {t.contact.etiqueta}
                </p>
                <h2
                  className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0F172A]"
                  style={{ textWrap: 'balance' }}
                >
                  {t.contact.titulo}
                </h2>
                <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                  {t.contact.subtitulo}
                </p>

                <dl className="mt-8 space-y-5 border-t border-slate-100 pt-6">
                  <div className="flex items-start gap-3.5">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#F8FAFC] border border-slate-200 text-[#003B73] shrink-0">
                      <Phone className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <div>
                      <dt className="text-xs font-medium text-slate-500">
                        {t.contact.telefoneLabel}
                      </dt>
                      <dd className="mt-0.5 font-mono-tabular text-sm font-semibold text-[#003B73]">
                        <a
                          href={`tel:${COMPANY_INFO.telefoneExibicao.replace(/\s+/g, '')}`}
                          className="hover:underline"
                        >
                          {COMPANY_INFO.telefoneExibicao}
                        </a>
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#F8FAFC] border border-slate-200 text-[#003B73] shrink-0">
                      <Mail className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <div>
                      <dt className="text-xs font-medium text-slate-500">
                        {t.contact.emailLabel}
                      </dt>
                      <dd className="mt-0.5 text-sm font-semibold text-[#003B73]">
                        <a
                          href={`mailto:${COMPANY_INFO.email}`}
                          className="hover:underline"
                        >
                          {COMPANY_INFO.email}
                        </a>
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#F8FAFC] border border-slate-200 text-[#003B73] shrink-0">
                      <MapPin className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <div>
                      <dt className="text-xs font-medium text-slate-500">
                        {t.contact.sedeLabel}
                      </dt>
                      <dd className="mt-0.5 text-sm text-slate-700">
                        {COMPANY_INFO.localizacao} · NIF{' '}
                        <span className="font-mono-tabular font-medium text-[#003B73]">
                          {COMPANY_INFO.nif}
                        </span>
                      </dd>
                    </div>
                  </div>
                </dl>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-100 space-y-3">
                <a
                  href={COMPANY_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2.5 min-h-[44px] rounded-lg bg-[#003B73] px-5 py-3 text-sm font-semibold text-white hover:bg-[#002a54] transition-colors whitespace-nowrap"
                >
                  <MessageSquare className="w-4 h-4" aria-hidden="true" />
                  <span>{t.contact.whatsappDirecto}</span>
                </a>

                <button
                  type="button"
                  onClick={() => setAdminAberto((prev) => !prev)}
                  className="w-full inline-flex items-center justify-between rounded-lg border border-slate-200 bg-[#F8FAFC] px-4 py-2.5 text-xs font-medium text-slate-600 hover:text-[#003B73] transition-colors cursor-pointer"
                >
                  <span className="inline-flex items-center gap-2">
                    <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{t.contact.adminToggle}</span>
                  </span>
                  {adminAberto ? (
                    <ChevronUp className="w-4 h-4" />
                  ) : (
                    <ChevronDown className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>
          </ScrollReveal>

          {/* Coluna direita: Formulário inteligente conectado à API */}
          <ScrollReveal delay={0.08} className="lg:col-span-7 flex">
            <div className="w-full rounded-2xl bg-white border border-slate-200 p-7 sm:p-9">
              <div className="pb-5 mb-6 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h3 className="font-display text-xl font-bold text-[#003B73]">
                    {t.contact.formTitulo}
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-slate-500">
                    {t.contact.formSubtitulo}
                  </p>
                </div>
              </div>

              <QuoteFormFields
                selectedArea={selectedArea}
                selectedService={selectedService}
                prefillDescription={prefillDescription}
                idPrefix="section"
              />
            </div>
          </ScrollReveal>
        </div>

        {/* Painel administrativo colapsável protegido */}
        {adminAberto && (
          <div className="mt-6 rounded-xl bg-white border border-slate-200 p-6 sm:p-7">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b border-slate-100">
              <div>
                <h3 className="font-display text-base font-bold text-[#003B73]">
                  {t.contact.adminTitulo}
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  {adminMode === 'unclaimed' && !authToken
                    ? t.contact.adminSetupDesc
                    : t.contact.adminDesc}
                </p>
              </div>

              {!authToken ? (
                <form
                  onSubmit={handleAdminSubmit}
                  className="flex flex-wrap sm:flex-nowrap items-center gap-2"
                >
                  <input
                    type="password"
                    value={passcodeInput}
                    onChange={(e) => setPasscodeInput(e.target.value)}
                    placeholder={t.contact.adminPlaceholder}
                    aria-label={t.contact.adminPlaceholder}
                    autoComplete="current-password"
                    className="min-h-[40px] rounded-lg border border-slate-300 px-3 py-2 text-sm text-[#0F172A] focus:border-[#003B73] focus:outline-none"
                  />
                  {adminMode === 'unclaimed' && (
                    <input
                      type="password"
                      value={confirmPasscodeInput}
                      onChange={(e) => setConfirmPasscodeInput(e.target.value)}
                      placeholder={t.contact.adminSetupConfirmPlaceholder}
                      aria-label={t.contact.adminSetupConfirmPlaceholder}
                      autoComplete="new-password"
                      className="min-h-[40px] rounded-lg border border-slate-300 px-3 py-2 text-sm text-[#0F172A] focus:border-[#003B73] focus:outline-none"
                    />
                  )}
                  <button
                    type="submit"
                    disabled={carregandoRegistos}
                    className="inline-flex items-center gap-2 min-h-[40px] rounded-lg bg-[#003B73] px-4 py-2 text-sm font-semibold text-white hover:bg-[#002a54] disabled:opacity-60 whitespace-nowrap cursor-pointer"
                  >
                    {carregandoRegistos && <Loader2 className="w-4 h-4 animate-spin" />}
                    <span>
                      {adminMode === 'unclaimed'
                        ? t.contact.adminSetupBtn
                        : t.contact.adminBtn}
                    </span>
                  </button>
                </form>
              ) : (
                <div className="flex flex-wrap items-center gap-2">
                  <div className="inline-flex items-center gap-1 rounded-lg bg-[#F8FAFC] border border-slate-200 p-1">
                    <button
                      type="button"
                      onClick={() => setActiveTab('leads')}
                      className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                        activeTab === 'leads'
                          ? 'bg-[#003B73] text-white'
                          : 'text-slate-600 hover:text-[#003B73]'
                      }`}
                    >
                      {t.contact.adminTabLeads} ({leads?.length ?? 0})
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTab('careers')}
                      className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                        activeTab === 'careers'
                          ? 'bg-[#003B73] text-white'
                          : 'text-slate-600 hover:text-[#003B73]'
                      }`}
                    >
                      {t.contact.adminTabCareers} ({careers?.length ?? 0})
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={handleLogoutAdmin}
                    className="inline-flex items-center gap-1.5 min-h-[38px] rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
                  >
                    <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{t.contact.adminLogoutBtn}</span>
                  </button>
                </div>
              )}
            </div>

            {erroAdmin && (
              <div className="mt-4 flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{erroAdmin}</span>
              </div>
            )}

            {authToken && activeTab === 'leads' && leads && (
              <div className="mt-5 overflow-x-auto">
                {leads.length === 0 ? (
                  <p className="text-sm text-slate-500 py-4">
                    {t.contact.adminEmpty}
                  </p>
                ) : (
                  <table className="w-full text-left border-collapse text-sm">
                    <thead>
                      <tr className="border-b border-slate-200 text-xs uppercase text-slate-500">
                        <th className="py-2.5 pr-4 font-semibold">
                          {t.contact.adminColProtocolo}
                        </th>
                        <th className="py-2.5 pr-4 font-semibold">
                          {t.contact.adminColSolicitante}
                        </th>
                        <th className="py-2.5 pr-4 font-semibold">
                          {t.contact.adminColArea}
                        </th>
                        <th className="py-2.5 pr-4 font-semibold">
                          {t.contact.adminColContacto}
                        </th>
                        <th className="py-2.5 font-semibold">
                          {t.contact.adminColData}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {leads.map((lead) => (
                        <tr key={lead.id} className="align-top">
                          <td className="py-3 pr-4 font-mono-tabular text-xs font-semibold text-[#003B73] whitespace-nowrap">
                            {lead.protocolo}
                          </td>
                          <td className="py-3 pr-4">
                            <div className="font-medium text-[#0F172A]">
                              {lead.nome_completo}
                            </div>
                            {lead.empresa && (
                              <div className="text-xs text-slate-500">{lead.empresa}</div>
                            )}
                          </td>
                          <td className="py-3 pr-4">
                            <div className="font-medium text-slate-800">
                              {t.contact.form.areaNomes[
                                lead.area_interesse as AreaInteresse
                              ] || lead.area_interesse}
                            </div>
                            <div className="text-xs text-slate-500">
                              {lead.servico_especifico}
                            </div>
                          </td>
                          <td className="py-3 pr-4 text-xs text-slate-600">
                            <div className="font-mono-tabular">{lead.telefone}</div>
                            <div>{lead.email}</div>
                          </td>
                          <td className="py-3 font-mono-tabular text-xs text-slate-500 whitespace-nowrap">
                            {new Date(lead.criado_em).toLocaleDateString(dateLocale)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            )}

            {authToken && activeTab === 'careers' && careers && (
              <div className="mt-5 overflow-x-auto">
                {careers.length === 0 ? (
                  <p className="text-sm text-slate-500 py-4">
                    {t.contact.adminCareersEmpty}
                  </p>
                ) : (
                  <table className="w-full text-left border-collapse text-sm">
                    <thead>
                      <tr className="border-b border-slate-200 text-xs uppercase text-slate-500">
                        <th className="py-2.5 pr-4 font-semibold">
                          {t.contact.adminColProtocolo}
                        </th>
                        <th className="py-2.5 pr-4 font-semibold">
                          {t.contact.adminColCandidato}
                        </th>
                        <th className="py-2.5 pr-4 font-semibold">
                          {t.contact.adminColVaga}
                        </th>
                        <th className="py-2.5 pr-4 font-semibold">
                          {t.contact.adminColContacto}
                        </th>
                        <th className="py-2.5 font-semibold">
                          {t.contact.adminColData}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {careers.map((item) => {
                        const safeCvUrl = isSafeExternalUrl(item.portfolio_cv_url);
                        return (
                          <tr key={item.id} className="align-top">
                            <td className="py-3 pr-4 font-mono-tabular text-xs font-semibold text-[#003B73] whitespace-nowrap">
                              {item.protocolo}
                            </td>
                            <td className="py-3 pr-4">
                              <div className="font-medium text-[#0F172A]">
                                {item.nome_completo}
                              </div>
                              <div className="text-xs text-slate-500">
                                {item.nivel_academico} · {item.experiencia}
                              </div>
                            </td>
                            <td className="py-3 pr-4">
                              <div className="font-medium text-slate-800">
                                {item.tipo_candidatura}
                              </div>
                              <div className="text-xs text-slate-500">
                                {item.vaga_area}
                              </div>
                            </td>
                            <td className="py-3 pr-4 text-xs text-slate-600">
                              <div className="font-mono-tabular">{item.telefone}</div>
                              <div>{item.email}</div>
                              {safeCvUrl && (
                                <a
                                  href={safeCvUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="mt-1 inline-flex items-center gap-1 font-medium text-[#003B73] hover:underline"
                                >
                                  <span>CV / LinkedIn</span>
                                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                                </a>
                              )}
                            </td>
                            <td className="py-3 font-mono-tabular text-xs text-slate-500 whitespace-nowrap">
                              {new Date(item.criado_em).toLocaleDateString(dateLocale)}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
