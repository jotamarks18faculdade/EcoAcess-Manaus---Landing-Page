import { Contrast, Moon, Sun } from 'lucide-react';
import { motion, useMotionValue, useSpring } from 'motion/react';
import { useState, type MouseEvent } from 'react';
import type { ThemeMode } from '../App';
import { AppleStoreLogo, GooglePlayLogo } from './StoreLogos';

interface HeroSectionProps {
  onOpenDownload: (platform: 'ios' | 'android') => void;
  theme: ThemeMode;
  onChangeTheme: (theme: ThemeMode) => void;
}

const HERO_BANNER_PATH = '/assets/aistudio/Captura_de_tela_2026-11-29_211245_5966ef01.png';

const HERO_KPIS = [
  { value: '88%', label: 'Acurácia em 6 categorias', sub: 'Modelo MobileNetV3 on-device' },
  { value: '2,5 s', label: 'Tempo total de resposta', sub: 'Inferência local (~700 ms)' },
  { value: '30 PEVs', label: 'Pontos modelados em Manaus', sub: 'Rotas via Algoritmo de Dijkstra' },
  { value: '4,5 / 5', label: 'Satisfação média de uso', sub: 'Validação com usuários daltônicos' },
];

const THEME_OPTIONS: { id: ThemeMode; label: string; Icon: typeof Sun }[] = [
  { id: 'light', label: 'Claro', Icon: Sun },
  { id: 'dark', label: 'Escuro', Icon: Moon },
  { id: 'high-contrast', label: 'Alto Contraste', Icon: Contrast },
];

export function HeroSection({ onOpenDownload, theme, onChangeTheme }: HeroSectionProps) {
  const [bannerError, setBannerError] = useState(false);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const offsetX = useSpring(rawX, { stiffness: 120, damping: 20 });
  const offsetY = useSpring(rawY, { stiffness: 120, damping: 20 });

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
      {/* Subtle ambient emerald-forest radial glow matching the page color system */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,var(--accent-soft),transparent_75%)]"
      />

      <div className="relative mx-auto max-w-[1200px] px-5 pt-6 pb-12 sm:px-8 lg:pt-10 lg:pb-16">
        {/* Accessibility Theme Switcher Toolbar (Outside Top Bar Contract) */}
        <div className="mb-7 flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-4">
          <p className="text-xs font-medium text-[var(--text-muted)]">
            Manaus, Amazonas · Coleta Seletiva &amp; Acessibilidade Universal
          </p>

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

        {/* Animated Wide Hero Showcase Banner framed in page surface palette */}
        {!bannerError && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            onMouseMove={handleBannerMouseMove}
            onMouseLeave={handleBannerMouseLeave}
            className="relative mx-auto mb-10 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2 shadow-sm sm:p-2.5"
          >
            <div className="relative overflow-hidden rounded-xl bg-[#0D231B]">
              <motion.div
                animate={{ y: [0, -4, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              >
                <motion.div
                  style={{ x: offsetX, y: offsetY }}
                  className="will-change-transform"
                >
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

              {/* Soft emerald-tinted color integration veil for dark/light harmony */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0F6B43]/12 via-transparent to-[#0F6B43]/10 mix-blend-multiply dark:from-[#08120E]/25 dark:to-[#0F6B43]/20"
              />

              {/* Subtle compositor-only light sheen sweep */}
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

        {/* Balanced Centered Editorial Hero Copy & Store CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-4xl text-center"
        >
          <h1
            className="mx-auto font-display font-bold tracking-tight text-[var(--text-primary)]"
            style={{
              fontSize: 'clamp(2rem, 3.4vw, 3.15rem)',
              lineHeight: 1.1,
              textWrap: 'balance',
            }}
          >
            <span className="text-[var(--accent-highlight)]">EcoAcess Manaus:</span> Acessibilidade
            e Inteligência Artificial no Descarte de Resíduos.
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
            Uma solução móvel que integra IA, Teoria dos Grafos e acessibilidade universal para
            apoiar a identificação e o descarte correto de resíduos em Manaus.
          </p>

          {/* Official Store Download Buttons harmonized with page accent & surface palette */}
          <div className="mt-8 flex flex-col items-center">
            <p className="mb-3 text-xs font-medium tracking-wide text-[var(--text-muted)]">
              Disponível gratuitamente para dispositivos móveis
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3.5">
              <button
                type="button"
                onClick={() => onOpenDownload('ios')}
                className="inline-flex min-h-[52px] items-center gap-3 rounded-xl bg-[var(--accent-primary)] px-5 py-2.5 text-left text-[var(--accent-on-primary)] transition-all duration-150 hover:-translate-y-0.5 hover:bg-[var(--accent-primary-hover)] whitespace-nowrap shrink-0 cursor-pointer"
                aria-label="Baixar EcoAcess Manaus na App Store"
              >
                <AppleStoreLogo className="h-6 w-6 shrink-0" />
                <span className="flex flex-col leading-tight">
                  <span className="text-[11px] font-normal opacity-85">Baixar na</span>
                  <span className="text-sm font-semibold tracking-tight">App Store</span>
                </span>
              </button>

              <button
                type="button"
                onClick={() => onOpenDownload('android')}
                className="inline-flex min-h-[52px] items-center gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5 py-2.5 text-left text-[var(--text-primary)] transition-all duration-150 hover:-translate-y-0.5 hover:border-[var(--accent-primary)] hover:bg-[var(--bg-surface-alt)] whitespace-nowrap shrink-0 cursor-pointer"
                aria-label="Disponível no Google Play"
              >
                <GooglePlayLogo className="h-6 w-6 shrink-0" />
                <span className="flex flex-col leading-tight">
                  <span className="text-[11px] font-normal text-[var(--text-muted)]">
                    Disponível no
                  </span>
                  <span className="text-sm font-semibold tracking-tight">Google Play</span>
                </span>
              </button>
            </div>
          </div>
        </motion.div>

        {/* Full-Width 4-Column KPI Strip Below Hero */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 grid grid-cols-1 divide-y divide-[var(--border-subtle)] rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4"
        >
          {HERO_KPIS.map((kpi, idx) => (
            <div
              key={kpi.label}
              className={`px-6 py-5 ${
                idx >= 2 ? 'sm:border-t sm:border-[var(--border-subtle)] lg:border-t-0' : ''
              }`}
            >
              <p className="font-mono text-2xl font-semibold tracking-tight text-[var(--accent-highlight)] tabular-nums sm:text-3xl">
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
