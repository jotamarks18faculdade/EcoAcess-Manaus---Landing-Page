import type { WasteCategoryId } from '../data/ecoData';

interface ColorAddSymbolProps {
  category: WasteCategoryId;
  className?: string;
}

/**
 * Geometric ColorADD-inspired symbols so every waste category remains
 * unambiguously identifiable regardless of color vision deficiency.
 */
export function ColorAddSymbol({ category, className = 'w-7 h-7' }: ColorAddSymbolProps) {
  switch (category) {
    case 'plastico':
      // Red: upper-right triangle
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <rect x="2" y="2" width="28" height="28" rx="4" stroke="currentColor" strokeWidth="2" />
          <polygon points="9,22 23,10 23,22" fill="currentColor" />
        </svg>
      );
    case 'vidro':
      // Green: Blue triangle + Yellow diagonal bar
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <rect x="2" y="2" width="28" height="28" rx="4" stroke="currentColor" strokeWidth="2" />
          <polygon points="8,10 20,10 8,22" fill="currentColor" />
          <line x1="15" y1="24" x2="25" y2="14" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'metal':
      // Yellow: diagonal bar
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <rect x="2" y="2" width="28" height="28" rx="4" stroke="currentColor" strokeWidth="2" />
          <line x1="9" y1="23" x2="23" y2="9" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );
    case 'papel':
      // Blue: lower-left triangle
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <rect x="2" y="2" width="28" height="28" rx="4" stroke="currentColor" strokeWidth="2" />
          <polygon points="9,10 23,10 9,22" fill="currentColor" />
        </svg>
      );
    case 'organico':
      // Brown: composite organic marker (triangle + solid dot + base bar)
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <rect x="2" y="2" width="28" height="28" rx="4" stroke="currentColor" strokeWidth="2" />
          <circle cx="16" cy="13" r="4.5" fill="currentColor" />
          <line x1="8" y1="23" x2="24" y2="23" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'eletronico':
      // E-waste: geometric node / circuit diamond + cross
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <rect x="2" y="2" width="28" height="28" rx="4" stroke="currentColor" strokeWidth="2" />
          <polygon points="16,7 25,16 16,25 7,16" stroke="currentColor" strokeWidth="2.5" />
          <circle cx="16" cy="16" r="2.8" fill="currentColor" />
        </svg>
      );
  }
}
