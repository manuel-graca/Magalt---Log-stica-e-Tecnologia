/**
 * Componente de imagem resiliente (Zero-Broken-Image Policy).
 * Renderiza a fotografia com referrerPolicy="no-referrer" e fallback estilizado
 * em CSS/SVG caso um ficheiro de imagem falhe o carregamento.
 */

import { useState } from 'react';
import { Layers } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  fallbackTitle?: string;
  className?: string;
}

export function ResilientImage({
  src,
  alt,
  fallbackTitle,
  className = 'w-full h-full object-cover',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#003B73] to-[#002347] text-white p-4 text-center"
      >
        <Layers className="w-7 h-7 text-[#FCD106]" aria-hidden="true" />
        <span className="font-display text-xs font-semibold tracking-wide text-slate-100 max-w-[24ch]">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
