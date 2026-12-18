/**
 * Contexto React para gestão global do idioma seleccionado (PT -> EN -> FR).
 * Persiste a preferência no localStorage e actualiza o atributo lang do documento.
 */

import { createContext, useContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import {
  LANGUAGE_OPTIONS,
  TRANSLATIONS,
  type LanguageCode,
  type TranslationBundle,
} from './translations';

interface LanguageContextValue {
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
  t: TranslationBundle;
}

const STORAGE_KEY = 'magalt_language';

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

function getInitialLanguage(): LanguageCode {
  if (typeof window === 'undefined') return 'pt';
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'pt' || saved === 'en' || saved === 'fr') {
      return saved;
    }
  } catch {
    // Ignora falhas de acesso ao localStorage
  }
  return 'pt';
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<LanguageCode>(getInitialLanguage);

  const setLanguage = (lang: LanguageCode) => {
    setLanguageState(lang);
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignora falhas de acesso ao localStorage
    }
  };

  useEffect(() => {
    const meta = LANGUAGE_OPTIONS.find((opt) => opt.code === language);
    if (meta) {
      document.documentElement.lang = meta.htmlLang;
    }
    document.title = TRANSLATIONS[language].metaTitle;
  }, [language]);

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        t: TRANSLATIONS[language],
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage deve ser utilizado dentro de LanguageProvider');
  }
  return ctx;
}
