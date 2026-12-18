/**
 * Selector de idiomas na ordem: Português (PT), Inglês (EN) e Francês (FR).
 * Mantém apresentação minimalista sem caixas ou pílulas decorativas excessivas.
 */

import { Globe } from 'lucide-react';
import { LANGUAGE_OPTIONS, type LanguageCode } from '../i18n/translations';
import { useLanguage } from '../i18n/LanguageContext';

interface LanguageSwitcherProps {
  tone?: 'light' | 'dark';
  compact?: boolean;
}

export function LanguageSwitcher({
  tone = 'light',
  compact = false,
}: LanguageSwitcherProps) {
  const { language, setLanguage, t } = useLanguage();

  const textColor =
    tone === 'dark'
      ? 'text-slate-200 hover:text-white'
      : 'text-slate-600 hover:text-[#003B73]';

  const activeColor =
    tone === 'dark'
      ? 'text-[#FCD106] font-bold underline underline-offset-4 decoration-2'
      : 'text-[#003B73] font-bold underline underline-offset-4 decoration-[#FCD106] decoration-2';

  const dividerColor = tone === 'dark' ? 'text-white/25' : 'text-slate-300';

  return (
    <div
      role="group"
      aria-label={t.languageLabel}
      className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
    >
      <Globe
        className={`w-3.5 h-3.5 shrink-0 ${
          tone === 'dark' ? 'text-[#FCD106]' : 'text-[#003B73]'
        }`}
        aria-hidden="true"
      />
      <div className="inline-flex items-center gap-1 text-xs">
        {LANGUAGE_OPTIONS.map((opt, idx) => {
          const isActive = language === opt.code;
          return (
            <span key={opt.code} className="inline-flex items-center gap-1">
              {idx > 0 && (
                <span aria-hidden="true" className={dividerColor}>
                  /
                </span>
              )}
              <button
                type="button"
                onClick={() => setLanguage(opt.code as LanguageCode)}
                aria-pressed={isActive}
                title={opt.fullLabel}
                className={`px-1 py-1 transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#003B73] rounded-sm ${
                  isActive ? activeColor : textColor
                }`}
              >
                {compact ? opt.shortLabel : opt.shortLabel}
              </button>
            </span>
          );
        })}
      </div>
    </div>
  );
}
