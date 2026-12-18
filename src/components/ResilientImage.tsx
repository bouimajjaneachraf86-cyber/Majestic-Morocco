import { useState } from 'react';
import { ImageOff } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  priority?: boolean;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  priority = false,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#F1EAD8] via-[#E8DEC4] to-[#DCD0B0] text-[#14263F] p-6 text-center ${className}`}
      >
        <div className="w-11 h-11 rounded-lg border border-[#B8892B]/40 bg-[#FAF6EC]/90 flex items-center justify-center">
          <ImageOff className="w-5 h-5 text-[#8A6414]" aria-hidden="true" />
        </div>
        <div className="space-y-1 max-w-xs">
          <p className="font-[var(--font-display)] text-base font-bold text-[#14263F]">
            {fallbackTitle || 'Majestic Morocco'}
          </p>
          <p className="text-xs text-[#424B57] leading-relaxed">{alt}</p>
        </div>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
