import { CheckCircle2, ExternalLink, Smartphone, X } from 'lucide-react';
import { useEffect } from 'react';
import { ANDROID_RELEASE_URL } from '../data/ecoData';
import { AppleStoreLogo, GooglePlayLogo } from './StoreLogos';

interface DownloadModalProps {
  open: boolean;
  initialPlatform: 'ios' | 'android';
  onClose: () => void;
  onSelectPlatform: (platform: 'ios' | 'android') => void;
}

export function DownloadModal({
  open,
  initialPlatform,
  onClose,
  onSelectPlatform,
}: DownloadModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const isIos = initialPlatform === 'ios';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="download-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 shadow-xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-[var(--accent-highlight)]">
              EcoAcess Manaus Mobile · v1.0.0
            </p>
            <h2
              id="download-modal-title"
              className="mt-1 font-display text-2xl font-bold text-[var(--text-primary)]"
            >
              Baixar Aplicativo
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar janela de download"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border-subtle)] text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-surface-alt)] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Platform Switch */}
        <div className="mt-5 grid grid-cols-2 gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-1">
          <button
            type="button"
            onClick={() => onSelectPlatform('android')}
            className={`flex min-h-[42px] items-center justify-center gap-2 rounded-md text-sm font-semibold transition-colors cursor-pointer ${
              !isIos
                ? 'bg-[var(--accent-primary)] text-[var(--accent-on-primary)]'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            <GooglePlayLogo className="h-4 w-4" />
            <span>Google Play (v1.0.0)</span>
          </button>
          <button
            type="button"
            onClick={() => onSelectPlatform('ios')}
            className={`flex min-h-[42px] items-center justify-center gap-2 rounded-md text-sm font-semibold transition-colors cursor-pointer ${
              isIos
                ? 'bg-[var(--accent-primary)] text-[var(--accent-on-primary)]'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            <AppleStoreLogo className="h-4 w-4" />
            <span>App Store (Em breve)</span>
          </button>
        </div>

        <div className="mt-6 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-5">
          <div className="flex items-start gap-3.5">
            <Smartphone
              className="mt-0.5 h-6 w-6 shrink-0 text-[var(--accent-highlight)]"
              aria-hidden="true"
            />
            <div>
              <h3 className="font-display text-base font-bold text-[var(--text-primary)]">
                {isIos
                  ? 'App Store (iOS) — Em breve'
                  : 'Google Play / Android · Disponível via GitHub (v1.0.0)'}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                {isIos
                  ? 'A publicação na App Store para iOS está prevista para breve. Enquanto isso, a versão v1.0.0 para Android já está disponível para download via GitHub.'
                  : 'Ao clicar para baixar, você será levado ao GitHub — plataforma oficial onde o projeto guarda seu código-fonte e versões de lançamento. Na página que abrir, role até "Assets" e toque no arquivo .apk para instalar no Android.'}
              </p>
            </div>
          </div>

          <ul className="mt-4 space-y-2 border-t border-[var(--border-subtle)] pt-4 text-xs text-[var(--text-secondary)]">
            <li className="flex items-center gap-2">
              <CheckCircle2
                className="h-4 w-4 shrink-0 text-[var(--accent-highlight)]"
                aria-hidden="true"
              />
              Classificação offline em 6 categorias de resíduos (88% de acurácia)
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2
                className="h-4 w-4 shrink-0 text-[var(--accent-highlight)]"
                aria-hidden="true"
              />
              Símbolos ColorADD, hachuras táteis e contraste WCAG 2.1 AA para daltonismo
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2
                className="h-4 w-4 shrink-0 text-[var(--accent-highlight)]"
                aria-hidden="true"
              />
              30 PEVs em Manaus com rotas calculadas pelo Algoritmo de Dijkstra
            </li>
          </ul>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs text-[var(--text-muted)]">
            Projeto acadêmico · CEUNI – FAMETRO (Manaus, 2026)
          </p>

          <div className="flex flex-wrap items-center gap-2.5">
            {isIos ? (
              <span className="inline-flex min-h-[42px] items-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-2 text-xs font-semibold text-[var(--text-muted)]">
                App Store: Em breve
              </span>
            ) : (
              <a
                href={ANDROID_RELEASE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[var(--accent-primary)] px-5 py-2 text-sm font-semibold text-[var(--accent-on-primary)] transition-colors hover:bg-[var(--accent-primary-hover)] whitespace-nowrap shrink-0"
              >
                <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Baixar no GitHub (v1.0.0)</span>
              </a>
            )}

            <button
              type="button"
              onClick={onClose}
              className="min-h-[42px] rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-2 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-surface-alt)] cursor-pointer"
            >
              Fechar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
