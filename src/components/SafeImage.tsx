import { useState } from 'react';
import { EditorialVisualPlate } from './EditorialVisualPlate';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  wrapperClassName?: string;
  priority?: boolean;
  fallbackLabel?: string;
}

export function SafeImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  wrapperClassName = '',
  priority = false,
  fallbackLabel = 'Ruts to Real',
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (src.startsWith('editorial:')) {
    return (
      <div className={`overflow-hidden ${wrapperClassName}`}>
        <EditorialVisualPlate id={src} alt={alt} className="w-full h-full" />
      </div>
    );
  }

  if (!src || failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#EDE6F0] via-[#F5F1E9] to-[#E2E8E3] text-[#49365F] p-6 text-center ${wrapperClassName}`}
      >
        <svg
          width="36"
          height="36"
          viewBox="0 0 36 36"
          fill="none"
          aria-hidden="true"
          className="mb-3 text-[#718477]"
        >
          <circle cx="18" cy="18" r="16" stroke="currentColor" strokeWidth="1.2" />
          <path
            d="M18 10C18 10 13 15 13 20C13 22.7614 15.2386 25 18 25C20.7614 25 23 22.7614 23 20C23 15 18 10 18 10Z"
            stroke="currentColor"
            strokeWidth="1.2"
          />
        </svg>
        <span className="font-serif text-lg text-[#49365F]">{fallbackLabel}</span>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden ${wrapperClassName}`}>
      <img
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={className}
      />
    </div>
  );
}
