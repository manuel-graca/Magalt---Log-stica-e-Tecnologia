/**
 * Rodapé corporativo completo da MAGALT – Logística e Tecnologia.
 * Inclui logotipo vertical oficial, resumo institucional, links rápidos,
 * identificação legal (Luanda, Angola | NIF: 5002663163), contactos directos e redes sociais.
 */

import { Mail, Phone, MapPin, MessageSquare } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData.js';
import { useLanguage } from '../i18n/LanguageContext';
import { LanguageSwitcher } from './LanguageSwitcher';
import { MagaltLogo } from './MagaltLogo';
import { ScrollReveal } from './MotionPrimitives';

function SocialIcon({ id }: { id: string }) {
  switch (id) {
    case 'linkedin':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
        </svg>
      );
    case 'instagram':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
          <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z" />
        </svg>
      );
    case 'facebook':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
          <path d="M12 2.04c-5.5 0-10 4.49-10 10.02 0 5 3.66 9.15 8.44 9.9v-7H7.9v-2.9h2.54V9.85c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.23.19 2.23.19v2.47h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.45 2.9h-2.33v7a10 10 0 0 0 8.44-9.9c0-5.53-4.5-10.02-10-10.02z" />
        </svg>
      );
    default:
      // TikTok
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
          <path d="M16.6 5.82s.51.5 0 0A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.69 5.7 3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3s-1.88.09-3.24-1.48z" />
        </svg>
      );
  }
}

export function Footer() {
  const { t } = useLanguage();
  const anoAtual = new Date().getFullYear();

  return (
    <footer className="bg-[#003B73] text-white">
      <ScrollReveal yOffset={16}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
            {/* Bloco 1: Logotipo vertical e resumo institucional */}
            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col items-start gap-6">
              <MagaltLogo variant="vertical" tone="dark" />
              <p className="text-sm text-slate-200 leading-relaxed max-w-sm">
                {t.footer.resumo}
              </p>
            </div>

            {/* Bloco 2: Navegação rápida */}
            <div className="lg:col-span-3">
              <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#FCD106]">
                {t.footer.navegacaoTitulo}
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-200">
                {[
                  ...t.nav.links.flatMap((link) =>
                    link.children && link.children.length > 0
                      ? link.children
                      : [link]
                  ),
                  ...t.footer.extrasLinks,
                ].map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="hover:text-[#FCD106] transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Bloco 3: Contactos directos */}
            <div className="lg:col-span-3">
              <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#FCD106]">
                {t.footer.contactosTitulo}
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-slate-200">
                <li className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#FCD106] shrink-0" aria-hidden="true" />
                  <a
                    href={`tel:${COMPANY_INFO.telefoneExibicao.replace(/\s+/g, '')}`}
                    className="font-mono-tabular hover:text-[#FCD106] transition-colors"
                  >
                    {COMPANY_INFO.telefoneExibicao}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <MessageSquare
                    className="w-4 h-4 text-[#FCD106] shrink-0"
                    aria-hidden="true"
                  />
                  <a
                    href={COMPANY_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#FCD106] transition-colors"
                  >
                    {t.footer.whatsappLabel}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#FCD106] shrink-0" aria-hidden="true" />
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="hover:text-[#FCD106] transition-colors"
                  >
                    {COMPANY_INFO.email}
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#FCD106] mt-0.5 shrink-0" aria-hidden="true" />
                  <span>
                    {COMPANY_INFO.localizacao}
                    <span className="block font-mono-tabular text-xs text-slate-300 mt-0.5">
                      NIF: {COMPANY_INFO.nif}
                    </span>
                  </span>
                </li>
              </ul>
            </div>

            {/* Bloco 4: Redes Sociais */}
            <div className="lg:col-span-2">
              <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#FCD106]">
                {t.footer.redesTitulo}
              </h3>
              <p className="mt-4 font-mono-tabular text-xs text-slate-300">
                {COMPANY_INFO.handleRedes}
              </p>
              <div className="mt-3 flex flex-wrap gap-2.5">
                {COMPANY_INFO.redesSociais.map((rede) => (
                  <a
                    key={rede.id}
                    href={rede.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${rede.nome} – MAGALT (${rede.handle})`}
                    title={`${rede.nome}: ${rede.handle}`}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 bg-white/[0.06] text-white hover:bg-[#FCD106] hover:text-[#003B73] hover:border-[#FCD106] transition-colors"
                  >
                    <SocialIcon id={rede.id} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Barra inferior legal + seletor de idiomas */}
          <div className="mt-12 pt-6 border-t border-white/15 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-slate-300">
            <p>
              © {anoAtual} {COMPANY_INFO.nomeCompleto}. {t.footer.direitos}
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <span className="font-mono-tabular">
                {COMPANY_INFO.localizacao} · NIF: {COMPANY_INFO.nif}
              </span>
              <LanguageSwitcher tone="dark" />
            </div>
          </div>
        </div>
      </ScrollReveal>
    </footer>
  );
}
