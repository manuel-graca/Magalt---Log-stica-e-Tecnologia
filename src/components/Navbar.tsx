/**
 * Barra de navegação fixa superior da MAGALT.
 * Inclui logotipo transparente, 5 itens principais com submenu acessível em
 * "Produtos & Serviços" (Serviços, Academias, Produtos Comerciais),
 * selector de idioma (PT / EN / FR) e botão principal de proposta.
 */

import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { LanguageSwitcher } from './LanguageSwitcher';
import { MagaltLogo } from './MagaltLogo';

interface NavbarProps {
  onOpenProposalModal: () => void;
}

export function Navbar({ onOpenProposalModal }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDesktopDropdown, setOpenDesktopDropdown] = useState<string | null>(null);
  const [openMobileSubmenu, setOpenMobileSubmenu] = useState<string | null>(null);
  const { t } = useLanguage();
  const navRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenDesktopDropdown(null);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenDesktopDropdown(null);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const handleLinkClick = () => {
    setOpenDesktopDropdown(null);
    setMobileMenuOpen(false);
  };

  return (
    <header
      ref={navRef}
      className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-slate-200"
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 lg:gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zona 1: Logotipo oficial horizontal */}
        <a
          href="#inicio"
          aria-label={t.nav.homeAria}
          className="flex items-center whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#003B73] rounded-md"
        >
          <MagaltLogo variant="horizontal" />
        </a>

        {/* Zona 2: 5 itens de navegação com suporte a submenu em Produtos & Serviços */}
        <nav
          aria-label="Navegação principal"
          className="hidden lg:flex items-center gap-6 xl:gap-8 text-sm font-medium text-slate-600"
        >
          {t.nav.links.map((item) => {
            const hasChildren = Boolean(item.children && item.children.length > 0);
            const isOpen = openDesktopDropdown === item.label;

            if (!hasChildren) {
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={handleLinkClick}
                  className="relative py-1 text-slate-700 hover:text-[#003B73] transition-colors duration-150 whitespace-nowrap shrink-0 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-[#FCD106] after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#003B73] rounded-sm"
                >
                  {item.label}
                </a>
              );
            }

            return (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => setOpenDesktopDropdown(item.label)}
                onMouseLeave={() => setOpenDesktopDropdown(null)}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-haspopup="true"
                  onClick={() =>
                    setOpenDesktopDropdown((prev) =>
                      prev === item.label ? null : item.label
                    )
                  }
                  className={`relative inline-flex items-center gap-1.5 py-1 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#003B73] rounded-sm ${
                    isOpen ? 'text-[#003B73]' : 'text-slate-700 hover:text-[#003B73]'
                  }`}
                >
                  <span>{item.label}</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-150 ${
                      isOpen ? 'rotate-180 text-[#003B73]' : 'text-slate-400'
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {isOpen && (
                  <div className="absolute left-0 top-full pt-2 w-72 z-50">
                    <div
                      role="menu"
                      aria-label={item.label}
                      className="rounded-xl border border-slate-200 bg-white p-2 shadow-lg"
                    >
                      {item.children!.map((sub) => (
                        <a
                          key={sub.href}
                          href={sub.href}
                          role="menuitem"
                          onClick={handleLinkClick}
                          className="block rounded-lg px-3.5 py-2.5 transition-colors duration-150 hover:bg-[#F8FAFC] group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#003B73]"
                        >
                          <div className="text-sm font-semibold text-[#0F172A] group-hover:text-[#003B73] whitespace-nowrap">
                            {sub.label}
                          </div>
                          {sub.description && (
                            <div className="mt-0.5 text-xs text-slate-500">
                              {sub.description}
                            </div>
                          )}
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Zona 3: Selector de idioma (PT/EN/FR) + acção principal + menu mobile */}
        <div className="flex items-center gap-4 shrink-0">
          <div className="hidden sm:flex items-center">
            <LanguageSwitcher tone="light" />
          </div>

          <button
            type="button"
            onClick={onOpenProposalModal}
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-[#FCD106] px-5 py-2.5 text-sm font-semibold text-[#003B73] hover:bg-[#e8bf04] active:scale-[0.99] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#003B73] focus-visible:ring-offset-2"
          >
            {t.nav.cta}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? t.nav.closeMenu : t.nav.openMenu}
            className="inline-flex lg:hidden items-center justify-center w-11 h-11 rounded-lg border border-slate-200 text-[#003B73] hover:bg-slate-50 transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Gaveta de navegação responsiva para ecrãs móveis */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-4 shadow-sm">
          <nav aria-label="Navegação móvel" className="flex flex-col space-y-1">
            {t.nav.links.map((item) => {
              const hasChildren = Boolean(item.children && item.children.length > 0);
              const subOpen = openMobileSubmenu === item.label;

              if (!hasChildren) {
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={handleLinkClick}
                    className="flex items-center min-h-[44px] px-3 rounded-lg text-sm font-medium text-slate-700 hover:bg-[#F8FAFC] hover:text-[#003B73] transition-colors"
                  >
                    {item.label}
                  </a>
                );
              }

              return (
                <div key={item.label} className="rounded-lg">
                  <button
                    type="button"
                    aria-expanded={subOpen}
                    onClick={() =>
                      setOpenMobileSubmenu((prev) =>
                        prev === item.label ? null : item.label
                      )
                    }
                    className="w-full flex items-center justify-between min-h-[44px] px-3 rounded-lg text-sm font-medium text-slate-700 hover:bg-[#F8FAFC] hover:text-[#003B73] transition-colors cursor-pointer"
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-150 ${
                        subOpen ? 'rotate-180 text-[#003B73]' : 'text-slate-400'
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {subOpen && (
                    <div className="mt-1 ml-3 pl-3 border-l border-slate-200 space-y-1 pb-1">
                      {item.children!.map((sub) => (
                        <a
                          key={sub.href}
                          href={sub.href}
                          onClick={handleLinkClick}
                          className="flex flex-col justify-center min-h-[44px] px-3 py-1.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-[#F8FAFC] hover:text-[#003B73] transition-colors"
                        >
                          <span>{sub.label}</span>
                          {sub.description && (
                            <span className="text-xs font-normal text-slate-500">
                              {sub.description}
                            </span>
                          )}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

            <div className="pt-3 mt-2 border-t border-slate-100 flex items-center justify-between gap-4">
              <LanguageSwitcher tone="light" />
            </div>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenProposalModal();
                }}
                className="w-full min-h-[44px] rounded-lg bg-[#FCD106] px-5 py-2.5 text-sm font-semibold text-[#003B73] hover:bg-[#e8bf04] transition-colors cursor-pointer"
              >
                {t.nav.cta}
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
