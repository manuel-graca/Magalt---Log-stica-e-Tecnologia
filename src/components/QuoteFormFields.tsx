/**
 * Formulário inteligente reutilizável de Cotação, Contacto e Pré-inscrição.
 * Sincroniza dinamicamente os serviços disponíveis conforme a área escolhida,
 * valida os campos em Português de Angola e envia para o endpoint POST /api/contact.
 */

import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  MessageSquare,
  Send,
} from 'lucide-react';
import { COMPANY_INFO, CONTACT_AREAS } from '../data/companyData.js';
import { useLanguage } from '../i18n/LanguageContext';
import { submitContactRequest } from '../services/api';
import type { AreaInteresse, ContactResponsePayload } from '../types/magalt';

interface QuoteFormFieldsProps {
  selectedArea: AreaInteresse;
  selectedService: string;
  prefillDescription?: string;
  onSuccess?: (result: ContactResponsePayload) => void;
  idPrefix?: string;
}

const AREAS = Object.keys(CONTACT_AREAS) as AreaInteresse[];

export function QuoteFormFields({
  selectedArea,
  selectedService,
  prefillDescription = '',
  onSuccess,
  idPrefix = 'form',
}: QuoteFormFieldsProps) {
  const { t } = useLanguage();
  const formT = t.contact.form;

  const [area, setArea] = useState<AreaInteresse>(selectedArea);
  const [servico, setServico] = useState<string>(selectedService);
  const [nome, setNome] = useState('');
  const [empresa, setEmpresa] = useState('');
  const [telefone, setTelefone] = useState('');
  const [email, setEmail] = useState('');
  const [descricao, setDescricao] = useState(prefillDescription);

  const [enviando, setEnviando] = useState(false);
  const [erro, setErro] = useState<string | null>(null);
  const [sucesso, setSucesso] = useState<ContactResponsePayload | null>(null);

  // Actualiza área, serviço e eventual lista de produtos sempre que o utilizador clica num cartão, produto ou curso
  useEffect(() => {
    setArea(selectedArea);
    const opcoes = CONTACT_AREAS[selectedArea] || [];
    if (opcoes.includes(selectedService)) {
      setServico(selectedService);
    } else if (selectedService) {
      setServico(selectedService);
    } else if (opcoes.length > 0) {
      setServico(opcoes[0]);
    }
    if (prefillDescription) {
      setDescricao(prefillDescription);
    }
    setSucesso(null);
    setErro(null);
  }, [selectedArea, selectedService, prefillDescription]);

  const servicosDisponiveis = (() => {
    const lista = [...(formT.servicosPorArea[area] || [])];
    if (servico && !lista.some((item) => item.value === servico)) {
      lista.unshift({ value: servico, label: servico });
    }
    return lista;
  })();

  const handleAreaChange = (novaArea: AreaInteresse) => {
    setArea(novaArea);
    const opcoes = formT.servicosPorArea[novaArea] || [];
    setServico(opcoes[0]?.value || '');
    setErro(null);
  };

  const validarCampos = (): string | null => {
    if (nome.trim().length < 3) {
      return formT.errNome;
    }
    const telLimpo = telefone.trim().replace(/[\s\-()]/g, '');
    if (!/^\+?[0-9]{8,15}$/.test(telLimpo)) {
      return formT.errTelefone;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      return formT.errEmail;
    }
    if (descricao.trim().length < 10) {
      return formT.errDescricao;
    }
    return null;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErro(null);

    const erroValidacao = validarCampos();
    if (erroValidacao) {
      setErro(erroValidacao);
      return;
    }

    setEnviando(true);
    try {
      const resposta = await submitContactRequest({
        area_interesse: area,
        servico_especifico: servico,
        nome_completo: nome.trim(),
        empresa: empresa.trim(),
        telefone: telefone.trim(),
        email: email.trim(),
        descricao: descricao.trim(),
      });

      setSucesso(resposta);
      onSuccess?.(resposta);
    } catch (err) {
      const mensagem =
        err instanceof Error ? err.message : formT.errGenerico;
      setErro(mensagem);
    } finally {
      setEnviando(false);
    }
  };

  const handleNovaSolicitacao = () => {
    setSucesso(null);
    setErro(null);
    setNome('');
    setEmpresa('');
    setTelefone('');
    setEmail('');
    setDescricao('');
  };

  if (sucesso) {
    const areaExibida = formT.areaNomes[area] || area;
    const servicoExibido =
      formT.servicosPorArea[area]?.find((s) => s.value === servico)?.label ||
      servico;
    const whatsappTexto = encodeURIComponent(
      `${formT.whatsappPreMsg} (${sucesso.protocolo}) - ${areaExibida} / ${servicoExibido}. ${nome}.`
    );

    return (
      <div
        role="status"
        className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-6 sm:p-8"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2
            className="w-6 h-6 text-emerald-700 shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <div>
            <h3 className="font-display text-lg font-bold text-[#0F172A]">
              {formT.sucessoTitulo}
            </h3>
            <p className="mt-1.5 text-sm text-slate-700 leading-relaxed">
              {sucesso.mensagem}
            </p>
            <div className="mt-4 rounded-lg bg-white border border-emerald-200 px-4 py-3 text-xs sm:text-sm text-slate-700">
              <span className="text-slate-500">{formT.protocoloLabel} </span>
              <span className="font-mono-tabular font-semibold text-[#003B73]">
                {sucesso.protocolo}
              </span>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={`${COMPANY_INFO.whatsappUrl}?text=${whatsappTexto}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#003B73] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#002a54] transition-colors whitespace-nowrap"
              >
                <MessageSquare className="w-4 h-4" />
                <span>{formT.continuarWhatsapp}</span>
              </a>
              <button
                type="button"
                onClick={handleNovaSolicitacao}
                className="inline-flex items-center rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
              >
                {formT.novaSolicitacao}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {erro && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
        >
          <AlertCircle className="w-4 h-4 mt-0.5 shrink-0 text-red-600" aria-hidden="true" />
          <span>{erro}</span>
        </div>
      )}

      {/* Selecção da área e serviço específico */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor={`${idPrefix}-area`}
            className="block text-xs font-semibold uppercase tracking-wide text-slate-700 mb-1.5"
          >
            {formT.areaLabel}
          </label>
          <select
            id={`${idPrefix}-area`}
            value={area}
            onChange={(e) => handleAreaChange(e.target.value as AreaInteresse)}
            className="w-full min-h-[44px] rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#003B73] focus:outline-none focus:ring-2 focus:ring-[#003B73]/20"
          >
            {AREAS.map((item) => (
              <option key={item} value={item}>
                {formT.areaNomes[item] || item}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor={`${idPrefix}-servico`}
            className="block text-xs font-semibold uppercase tracking-wide text-slate-700 mb-1.5"
          >
            {formT.servicoLabel}
          </label>
          <select
            id={`${idPrefix}-servico`}
            value={servico}
            onChange={(e) => setServico(e.target.value)}
            className="w-full min-h-[44px] rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#003B73] focus:outline-none focus:ring-2 focus:ring-[#003B73]/20"
          >
            {servicosDisponiveis.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Identificação do solicitante */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor={`${idPrefix}-nome`}
            className="block text-xs font-semibold uppercase tracking-wide text-slate-700 mb-1.5"
          >
            {formT.nomeLabel}
          </label>
          <input
            id={`${idPrefix}-nome`}
            type="text"
            required
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            placeholder={formT.nomePlaceholder}
            className="w-full min-h-[44px] rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#003B73] focus:outline-none focus:ring-2 focus:ring-[#003B73]/20"
          />
        </div>

        <div>
          <label
            htmlFor={`${idPrefix}-empresa`}
            className="block text-xs font-semibold uppercase tracking-wide text-slate-700 mb-1.5"
          >
            {formT.empresaLabel}
          </label>
          <input
            id={`${idPrefix}-empresa`}
            type="text"
            value={empresa}
            onChange={(e) => setEmpresa(e.target.value)}
            placeholder={formT.empresaPlaceholder}
            className="w-full min-h-[44px] rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#003B73] focus:outline-none focus:ring-2 focus:ring-[#003B73]/20"
          />
        </div>
      </div>

      {/* Contactos de retorno */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor={`${idPrefix}-telefone`}
            className="block text-xs font-semibold uppercase tracking-wide text-slate-700 mb-1.5"
          >
            {formT.telefoneLabel}
          </label>
          <input
            id={`${idPrefix}-telefone`}
            type="tel"
            required
            value={telefone}
            onChange={(e) => setTelefone(e.target.value)}
            placeholder={formT.telefonePlaceholder}
            className="w-full min-h-[44px] rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#003B73] focus:outline-none focus:ring-2 focus:ring-[#003B73]/20"
          />
        </div>

        <div>
          <label
            htmlFor={`${idPrefix}-email`}
            className="block text-xs font-semibold uppercase tracking-wide text-slate-700 mb-1.5"
          >
            {formT.emailLabel}
          </label>
          <input
            id={`${idPrefix}-email`}
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={formT.emailPlaceholder}
            className="w-full min-h-[44px] rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#003B73] focus:outline-none focus:ring-2 focus:ring-[#003B73]/20"
          />
        </div>
      </div>

      {/* Descrição detalhada */}
      <div>
        <label
          htmlFor={`${idPrefix}-descricao`}
          className="block text-xs font-semibold uppercase tracking-wide text-slate-700 mb-1.5"
        >
          {formT.descricaoLabel}
        </label>
        <textarea
          id={`${idPrefix}-descricao`}
          rows={4}
          required
          value={descricao}
          onChange={(e) => setDescricao(e.target.value)}
          placeholder={formT.descricaoPlaceholder}
          className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#003B73] focus:outline-none focus:ring-2 focus:ring-[#003B73]/20"
        />
      </div>

      <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <p className="text-xs text-slate-500">
          {formT.obrigatorioNota}
        </p>

        <button
          type="submit"
          disabled={enviando}
          className="inline-flex items-center justify-center gap-2.5 min-h-[44px] rounded-lg bg-[#FCD106] px-6 py-3 text-sm font-semibold text-[#003B73] hover:bg-[#e8bf04] disabled:opacity-60 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#003B73]"
        >
          {enviando ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
              <span>{formT.enviandoBtn}</span>
            </>
          ) : (
            <>
              <Send className="w-4 h-4" aria-hidden="true" />
              <span>{formT.enviarBtn}</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
}
