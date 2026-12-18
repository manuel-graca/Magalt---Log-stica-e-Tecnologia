/**
 * Componente de marca oficial da MAGALT.
 * Suporta as versões horizontal (Navbar) e vertical (Footer/Institucional),
 * utilizando os ficheiros oficiais importados com fallback em SVG vectorizado
 * (onda azul circular e tipografia condensada).
 */

import { useState } from 'react';
import { COMPANY_INFO } from '../data/companyData.js';

interface MagaltLogoProps {
  variant?: 'horizontal' | 'vertical';
  tone?: 'light' | 'dark';
  className?: string;
}

function WaveEmblemSvg({ className = 'w-9 h-9' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="50" cy="50" r="46" fill="#003B73" />
      <path
        d="M16 58C26 58 32 45 41 31C46 23 53 20 56 26C58 30 51 44 48 53C46 59 50 61 55 54C61 46 68 38 74 42C79 45 75 56 80 58C83 59 86 57 88 55C85 68 74 79 62 79C53 79 51 71 54 62C47 71 39 78 32 76C26 74 28 65 31 58C24 62 18 63 14 59L16 58Z"
        fill="#FCD106"
      />
    </svg>
  );
}

export function MagaltLogo({
  variant = 'horizontal',
  tone = 'light',
  className = '',
}: MagaltLogoProps) {
  const [imageError, setImageError] = useState(false);

  if (variant === 'vertical') {
    if (!imageError) {
      return (
        <div
          className={`inline-flex items-center justify-center overflow-hidden rounded-xl bg-[#FCD106] border border-[#003B73]/15 w-36 h-36 shrink-0 ${className}`}
        >
          <img
            src={COMPANY_INFO.logos.vertical}
            alt="Logotipo vertical MAGALT – Logística e Tecnologia"
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className="w-full h-full object-cover object-center scale-105"
          />
        </div>
      );
    }

    // Fallback vetorial vertical em SVG limpo
    const textColor = tone === 'dark' ? 'text-white' : 'text-[#003B73]';
    const subColor = tone === 'dark' ? 'text-[#FCD106]' : 'text-[#003B73]';
    return (
      <div className={`inline-flex flex-col items-center gap-2.5 ${className}`}>
        <WaveEmblemSvg className="w-16 h-16" />
        <div className="text-center leading-none">
          <span
            className={`block font-display text-2xl font-extrabold tracking-tight uppercase ${textColor}`}
          >
            MAGALT
          </span>
          <span
            className={`mt-1 block text-[10px] font-bold tracking-[0.16em] uppercase ${subColor}`}
          >
            Logística &amp; Tecnologia
          </span>
        </div>
      </div>
    );
  }

  // Versão horizontal dedicada ao cabeçalho / Navbar (fundo transparente)
  if (!imageError) {
    return (
      <div className={`inline-flex items-center shrink-0 ${className}`}>
        <img
          src={COMPANY_INFO.logos.horizontal}
          alt="MAGALT – Logística e Tecnologia"
          referrerPolicy="no-referrer"
          onError={() => setImageError(true)}
          className="h-10 sm:h-11 w-auto object-contain"
        />
      </div>
    );
  }

  // Fallback vetorial horizontal em SVG limpo
  const primaryText = tone === 'dark' ? 'text-white' : 'text-[#003B73]';
  return (
    <div className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}>
      <WaveEmblemSvg className="w-9 h-9 shrink-0" />
      <span className={`font-display text-xl font-extrabold tracking-tight uppercase ${primaryText}`}>
        MAGALT
      </span>
    </div>
  );
}
