import { Brand } from '../types/mtb';

interface BrandMarkProps {
  brand: Brand;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

/**
 * Clean typographic brand wordmarks inspired by each manufacturer's
 * authentic cycling identity without relying on fragile external logo URLs.
 */
export function BrandMark({ brand, size = 'md', className = '' }: BrandMarkProps) {
  const sizeClasses = {
    sm: 'text-sm',
    md: 'text-lg',
    lg: 'text-2xl',
  }[size];

  const styleMap: Record<Brand['wordmarkStyle'], string> = {
    bold: 'font-extrabold tracking-tight uppercase',
    condensed: 'font-bold tracking-[-0.03em] uppercase',
    wide: 'font-semibold tracking-[0.14em] uppercase',
    italic: 'font-extrabold italic tracking-[-0.02em] uppercase',
    geometric: 'font-bold tracking-[0.06em] uppercase',
    mono: 'font-mono font-semibold tracking-[0.08em] uppercase',
  };

  // Bespoke accent treatments for iconic silhouettes
  if (brand.id === 'yt') {
    return (
      <span
        className={`inline-flex items-baseline gap-1.5 font-display ${sizeClasses} ${className}`}
      >
        <span className="font-extrabold tracking-[-0.06em]">YT</span>
        <span className="text-[0.58em] font-semibold tracking-[0.18em] uppercase opacity-75">
          Industries
        </span>
      </span>
    );
  }

  if (brand.id === 'santa-cruz') {
    return (
      <span
        className={`inline-block font-display font-extrabold uppercase tracking-[0.06em] ${sizeClasses} ${className}`}
      >
        Santa Cruz
      </span>
    );
  }

  return (
    <span
      className={`inline-block font-display leading-none ${styleMap[brand.wordmarkStyle]} ${sizeClasses} ${className}`}
    >
      {brand.name}
    </span>
  );
}
