import { AppleStoreLogo, GooglePlayLogo } from './StoreLogos';

interface FooterProps {
  onOpenDownload: (platform?: 'ios' | 'android') => void;
}

export function Footer({ onOpenDownload }: FooterProps) {
  return (
    <footer className="bg-[var(--bg-inverse)] text-[var(--text-inverse)]">
      <div className="mx-auto max-w-[1200px] px-5 py-14 sm:px-8">
        <div className="grid grid-cols-1 gap-10 border-b border-white/15 pb-12 lg:grid-cols-12">
          {/* Brand & Store Links */}
          <div className="lg:col-span-5">
            <a
              href="#topo"
              className="font-display text-2xl font-bold tracking-tight text-white"
            >
              EcoAcess Manaus
            </a>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-white/75">
              Aplicação de Inteligência Artificial, Teoria dos Grafos e acessibilidade universal
              para identificação e descarte correto de resíduos sólidos por pessoas com daltonismo.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onOpenDownload('ios')}
                className="inline-flex min-h-[46px] items-center gap-2.5 rounded-lg border border-white/25 bg-white/5 px-4 py-2 text-left text-white transition-colors hover:bg-white/15 whitespace-nowrap shrink-0 cursor-pointer"
                aria-label="Baixar na App Store"
              >
                <AppleStoreLogo className="h-5 w-5 shrink-0" />
                <span className="flex flex-col leading-tight">
                  <span className="text-[10px] text-white/70">Baixar na</span>
                  <span className="text-xs font-semibold">App Store</span>
                </span>
              </button>

              <button
                type="button"
                onClick={() => onOpenDownload('android')}
                className="inline-flex min-h-[46px] items-center gap-2.5 rounded-lg border border-white/25 bg-white/5 px-4 py-2 text-left text-white transition-colors hover:bg-white/15 whitespace-nowrap shrink-0 cursor-pointer"
                aria-label="Disponível no Google Play"
              >
                <GooglePlayLogo className="h-5 w-5 shrink-0" />
                <span className="flex flex-col leading-tight">
                  <span className="text-[10px] text-white/70">Disponível no</span>
                  <span className="text-xs font-semibold">Google Play</span>
                </span>
              </button>
            </div>
          </div>

          {/* Academic Credits */}
          <div className="lg:col-span-4">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-highlight)]">
              Ficha Acadêmica
            </h2>
            <dl className="mt-4 space-y-3 text-sm">
              <div>
                <dt className="text-xs text-white/65">Projeto desenvolvido por</dt>
                <dd className="mt-0.5 font-medium text-white">
                  José Maria de Souza Marques e Lenarth Lemos Lustosa
                </dd>
              </div>
              <div>
                <dt className="text-xs text-white/65">Orientação</dt>
                <dd className="mt-0.5 font-medium text-white">Profa. Dra. Luana Magalhães Leal</dd>
              </div>
              <div>
                <dt className="text-xs text-white/65">Instituição</dt>
                <dd className="mt-0.5 font-medium text-white">
                  Centro Universitário CEUNI – FAMETRO (Manaus - AM, 2026)
                </dd>
              </div>
            </dl>
          </div>

          {/* Navigation Mirror */}
          <div className="lg:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-highlight)]">
              Seções
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-white/80">
              <li>
                <a href="#topo" className="transition-colors hover:text-white">
                  Início &amp; Download
                </a>
              </li>
              <li>
                <a href="#descarte-ia" className="transition-colors hover:text-white">
                  Descarte Inteligente com IA
                </a>
              </li>
              <li>
                <a href="#acessibilidade" className="transition-colors hover:text-white">
                  Acessibilidade &amp; Daltonismo
                </a>
              </li>
              <li>
                <a href="#impacto-ods" className="transition-colors hover:text-white">
                  Impacto ODS &amp; 30 PEVs
                </a>
              </li>
              <li>
                <a href="#tecnologia" className="transition-colors hover:text-white">
                  Tecnologia &amp; Metodologia
                </a>
              </li>
              <li>
                <a href="#sugestoes" className="transition-colors hover:text-white">
                  Sugestões &amp; Evolução
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-3 pt-8 text-xs text-white/65 sm:flex-row sm:items-center">
          <p>EcoAcess Manaus · Bacharelado em Ciência da Computação · CEUNI – FAMETRO</p>
          <p>Manaus – AM · 2026</p>
        </div>
      </div>
    </footer>
  );
}
