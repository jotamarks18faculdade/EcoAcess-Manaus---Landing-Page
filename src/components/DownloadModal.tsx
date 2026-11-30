import { CheckCircle2, Smartphone, X } from 'lucide-react';
import { useEffect } from 'react';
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
              EcoAcess Manaus Mobile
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
            onClick={() => onSelectPlatform('ios')}
            className={`flex min-h-[42px] items-center justify-center gap-2 rounded-md text-sm font-semibold transition-colors cursor-pointer ${
              isIos
                ? 'bg-[var(--accent-primary)] text-[var(--accent-on-primary)]'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            <AppleStoreLogo className="h-4 w-4" />
            <span>iOS (App Store)</span>
          </button>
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
            <span>Android (Google Play)</span>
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
                  ? 'Versão iOS · React Native & Expo'
                  : 'Versão Android · React Native & TensorFlow Lite'}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                {isIos
                  ? 'Compatível com iOS 15+ e CoreML / TensorFlow Lite para classificação on-device, símbolos ColorADD e navegação por voz.'
                  : 'Compatível com Android 10+ com aceleração local TensorFlow Lite (modelo MobileNetV3 de 5 MB), retorno vibratório e GPS.'}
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
              Símbolos ColorADD, hachuras táteis e contraste WCAG 2.1 AA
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

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-[var(--text-muted)]">
            Projeto acadêmico · CEUNI – FAMETRO (Manaus, 2026)
          </p>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[42px] rounded-lg bg-[var(--accent-primary)] px-5 py-2 text-sm font-semibold text-[var(--accent-on-primary)] transition-colors hover:bg-[var(--accent-primary-hover)] cursor-pointer"
          >
            Entendido
          </button>
        </div>
      </div>
    </div>
  );
}
