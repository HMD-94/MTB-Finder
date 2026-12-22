import { useState } from 'react';
import { Mountain } from 'lucide-react';

interface BikeImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  objectPosition?: string;
  bgTone?: 'light' | 'warm' | 'dark';
}

export function BikeImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  objectPosition = '50% 50%',
  bgTone = 'light',
}: BikeImageProps) {
  const [hasError, setHasError] = useState(false);

  const bgClasses = {
    light: 'bg-[#ECECEE]',
    warm: 'bg-[#E8E6E3]',
    dark: 'bg-[#1D1F23]',
  }[bgTone];

  if (hasError) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center gap-2 overflow-hidden ${bgClasses} ${className}`}
      >
        <Mountain
          className={`h-9 w-9 ${bgTone === 'dark' ? 'text-white/40' : 'text-neutral-400'}`}
          strokeWidth={1.5}
        />
        <span
          className={`px-4 text-center text-xs font-medium ${
            bgTone === 'dark' ? 'text-white/60' : 'text-neutral-500'
          }`}
        >
          {alt}
        </span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden ${bgClasses} ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setHasError(true)}
        style={{ objectPosition }}
        className={`h-full w-full object-cover transition-transform duration-300 ease-out ${imgClassName}`}
      />
    </div>
  );
}
