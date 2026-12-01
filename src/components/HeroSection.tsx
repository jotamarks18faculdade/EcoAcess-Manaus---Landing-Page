import { Contrast, Moon, Square, Sun, Volume2 } from 'lucide-react';
import { motion, useMotionValue, useSpring } from 'motion/react';
import { useEffect, useState, type MouseEvent } from 'react';
import type { ThemeMode } from '../App';
import { ANDROID_RELEASE_URL } from '../data/ecoData';
import { AppleStoreLogo, GooglePlayLogo } from './StoreLogos';

interface HeroSectionProps {
  onOpenDownload: (platform: 'ios' | 'android') => void;
  theme: ThemeMode;
  onChangeTheme: (theme: ThemeMode) => void;
}

const HERO_BANNER_PATH = '/assets/aistudio/Captura_de_tela_2026-11-29_211245_5966ef01.png';

const HERO_KPIS = [
  { value: '88%', label: 'Acurácia em 6 categorias', sub: 'MobileNetV3 quantizado (5 MB)' },
  { value: 'ColorADD', label: 'Código universal + hachuras', sub: 'Autonomia para todos os tipos de daltonismo' },
  { value: '30 PEVs', label: 'Pontos modelados em Manaus', sub: 'Rotas via Algoritmo de Dijkstra' },
  { value: '100%', label: 'Autonomia nos testes reais', sub: 'Validação com usuários daltônicos (4,5 / 5)' },
];

const THEME_OPTIONS: { id: ThemeMode; label: string; Icon: typeof Sun }[] = [
  { id: 'light', label: 'Claro', Icon: Sun },
  { id: 'dark', label: 'Escuro', Icon: Moon },
  { id: 'high-contrast', label: 'Alto Contraste', Icon: Contrast },
];

export function HeroSection({ onOpenDownload, theme, onChangeTheme }: HeroSectionProps) {
  const [bannerError, setBannerError] = useState(false);
  const [speaking, setSpeaking] = useState(false);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const offsetX = useSpring(rawX, { stiffness: 120, damping: 20 });
  const offsetY = useSpring(rawY, { stiffness: 120, damping: 20 });

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const handleToggleSpeech = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
      return;
    }

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(
      'EcoAcess Manaus: Aplicação de Inteligência Artificial para Acessibilidade na Identificação e no Descarte de Resíduos Sólidos por Pessoas com Daltonismo. O sistema elimina a barreira das cores convencionais das lixeiras usando visão computacional MobileNetV3, código geométrico ColorADD, texturas táteis exclusivas, alertas sonoros e rotas para 30 pontos de entrega voluntária em Manaus.'
    );
    utterance.lang = 'pt-BR';
    utterance.rate = 1;
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);
    setSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  const handleBannerMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;
    rawX.set(relX * -10);
    rawY.set(relY * -6);
  };

  const handleBannerMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <section
      id="topo"
      className="relative overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[560px] bg-[radial-gradient(ellipse_75%_55%_at_50%_0%,var(--accent-soft),transparent_75%)]"
      />

      <div className="relative mx-auto max-w-[1200px] px-5 pt-6 pb-14 sm:px-8 lg:pt-10 lg:pb-20">
        {/* Accessibility Toolbar */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-4">
          <p className="text-xs font-medium text-[var(--text-muted)]">
            Manaus, Amazonas · Inclusão no Descarte de Resíduos para Pessoas com Daltonismo
          </p>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleToggleSpeech}
              aria-pressed={speaking}
              className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                speaking
                  ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)] text-[var(--accent-on-primary)]'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--accent-primary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {speaking ? (
                <Square className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              ) : (
                <Volume2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              )}
              <span>{speaking ? 'Parar áudio' : 'Ouvir resumo'}</span>
            </button>

            <div
              role="group"
              aria-label="Selecionar tema de contraste da página"
              className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1"
            >
              {THEME_OPTIONS.map(({ id, label, Icon }) => {
                const active = theme === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => onChangeTheme(id)}
                    aria-pressed={active}
                    className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-md px-3 py-1 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[var(--accent-primary)] text-[var(--accent-on-primary)]'
                        : 'text-[var(--text-secondary)] hover:bg-[var(--bg-surface-alt)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Asymmetric Editorial Headline Spread */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-12"
        >
          <div className="lg:col-span-8">
            <h1
              className="font-display font-semibold tracking-tight text-[var(--text-primary)]"
              style={{
                fontSize: 'clamp(2.1rem, 3.9vw, 3.6rem)',
                lineHeight: 1.05,
                textWrap: 'balance',
              }}
            >
              <span className="text-[var(--accent-highlight)]">EcoAcess Manaus:</span>{' '}
              IA e Acessibilidade no Descarte de Resíduos para Pessoas com Daltonismo.
            </h1>
          </div>

          <div className="lg:col-span-4 lg:pb-1">
            <p className="text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              Elimina a dependência das cores das lixeiras ao unir visão computacional, símbolos
              ColorADD, texturas táteis e rotas até PEVs para garantir autonomia total a pessoas com
              daltonismo.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <a
                href={ANDROID_RELEASE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[50px] items-center gap-2.5 rounded-xl bg-[var(--accent-primary)] px-4 py-2 text-left text-[var(--accent-on-primary)] transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[var(--accent-primary-hover)] whitespace-nowrap shrink-0"
                aria-label="Baixar versão Android (v1.0.0) referente à Google Play"
              >
                <GooglePlayLogo className="h-5 w-5 shrink-0" />
                <span className="flex flex-col leading-tight">
                  <span className="text-[10px] font-normal opacity-85">Disponível no</span>
                  <span className="text-xs font-semibold tracking-tight">Google Play</span>
                </span>
              </a>

              <button
                type="button"
                onClick={() => onOpenDownload('ios')}
                className="inline-flex min-h-[50px] items-center gap-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2 text-left text-[var(--text-primary)] transition-transform duration-150 hover:-translate-y-0.5 hover:border-[var(--accent-primary)] hover:bg-[var(--bg-surface-alt)] whitespace-nowrap shrink-0 cursor-pointer"
                aria-label="App Store — Em breve"
              >
                <AppleStoreLogo className="h-5 w-5 shrink-0 opacity-75" />
                <span className="flex flex-col leading-tight">
                  <span className="text-[10px] font-normal text-[var(--text-muted)]">
                    Em breve
                  </span>
                  <span className="text-xs font-semibold tracking-tight">App Store</span>
                </span>
              </button>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-[var(--text-muted)]">
              O botão Google Play abre o <strong className="text-[var(--text-secondary)]">GitHub</strong>{' '}
              — plataforma oficial onde hospedamos o código e o arquivo instalador (APK v1.0.0) do
              aplicativo.
            </p>
          </div>
        </motion.div>

        {/* Animated Full-Width Banner Showcase */}
        {!bannerError && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            onMouseMove={handleBannerMouseMove}
            onMouseLeave={handleBannerMouseLeave}
            className="relative mt-10 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2 sm:p-2.5"
          >
            <div className="relative overflow-hidden rounded-xl bg-[#071510]">
              <motion.div
                animate={{ y: [0, -4, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              >
                <motion.div style={{ x: offsetX, y: offsetY }} className="will-change-transform">
                  <motion.img
                    src={HERO_BANNER_PATH}
                    alt="EcoAcess Manaus — Identificação sem barreiras: IA para Acessibilidade no Descarte de Resíduos, Tecnologia e Inclusão em Manaus"
                    referrerPolicy="no-referrer"
                    onError={() => setBannerError(true)}
                    initial={{ scale: 1.02 }}
                    animate={{ scale: [1.005, 1.02, 1.005] }}
                    transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
                    className="block h-auto w-full select-none object-cover transition-[filter] duration-200 dark:brightness-[0.92] dark:contrast-[1.04]"
                  />
                </motion.div>
              </motion.div>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0B6E46]/12 via-transparent to-[#0B6E46]/10 mix-blend-multiply dark:from-[#071510]/25 dark:to-[#0B6E46]/20"
              />

              <motion.div
                aria-hidden="true"
                initial={{ x: '-120%' }}
                animate={{ x: ['-120%', '220%'] }}
                transition={{
                  duration: 3.2,
                  repeat: Infinity,
                  repeatDelay: 5.5,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/15 to-transparent"
              />
            </div>
          </motion.div>
        )}

        {/* Open-Hairline 4-Column KPI Rail */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 grid grid-cols-1 divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)] sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4"
        >
          {HERO_KPIS.map((kpi, idx) => (
            <div
              key={kpi.label}
              className={`py-5 sm:px-6 ${idx === 0 ? 'sm:pl-0' : ''} ${
                idx === 3 ? 'sm:pr-0' : ''
              } ${idx >= 2 ? 'sm:border-t sm:border-[var(--border-subtle)] lg:border-t-0' : ''}`}
            >
              <p className="font-mono text-3xl font-semibold tracking-tight text-[var(--accent-highlight)] tabular-nums">
                {kpi.value}
              </p>
              <p className="mt-1.5 text-sm font-semibold text-[var(--text-primary)]">{kpi.label}</p>
              <p className="mt-0.5 text-xs text-[var(--text-muted)]">{kpi.sub}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
