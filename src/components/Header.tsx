import { Menu, X } from 'lucide-react';
import { useState } from 'react';

interface HeaderProps {
  onOpenDownload: (platform?: 'ios' | 'android') => void;
}

const NAV_LINKS = [
  { href: '#descarte-ia', label: 'Descarte com IA' },
  { href: '#acessibilidade', label: 'Daltonismo' },
  { href: '#impacto-ods', label: 'Impacto ODS' },
  { href: '#tecnologia', label: 'Tecnologia' },
  { href: '#sugestoes', label: 'Sugestões' },
];

export function Header({ onOpenDownload }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-5 py-3.5 sm:px-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#topo"
          className="whitespace-nowrap shrink-0 font-display text-lg font-bold tracking-tight text-[var(--text-primary)]"
        >
          EcoAcess Manaus
        </a>

        {/* Zone 2: 4 concise single-line text links */}
        <nav aria-label="Navegação principal" className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 text-sm font-medium text-[var(--text-secondary)] underline-offset-4 transition-colors duration-150 hover:text-[var(--accent-highlight)] hover:underline"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onOpenDownload()}
            className="hidden min-h-[40px] items-center justify-center rounded-lg bg-[var(--accent-primary)] px-4 py-2 text-sm font-semibold text-[var(--accent-on-primary)] transition-colors duration-150 hover:bg-[var(--accent-primary-hover)] whitespace-nowrap shrink-0 sm:inline-flex cursor-pointer"
          >
            Baixar Aplicativo
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-surface-alt)] md:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5 py-4 md:hidden">
          <nav aria-label="Navegação móvel" className="flex flex-col gap-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-surface-alt)]"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenDownload();
              }}
              className="mt-2 flex min-h-[44px] w-full items-center justify-center rounded-lg bg-[var(--accent-primary)] px-4 py-2.5 text-sm font-semibold text-[var(--accent-on-primary)] transition-colors hover:bg-[var(--accent-primary-hover)] cursor-pointer"
            >
              Baixar Aplicativo
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
