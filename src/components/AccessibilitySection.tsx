import { Contrast, Eye, Grid, MessageSquareText, Moon, Sun, Volume2 } from 'lucide-react';
import { motion, useInView } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import type { ThemeMode } from '../App';
import { SURVEY_STATS, WASTE_CATEGORIES } from '../data/ecoData';
import { ColorAddSymbol } from './ColorAddSymbol';

type VisionMode = 'normal' | 'protanopia' | 'deuteranopia' | 'tritanopia' | 'grayscale';

interface AccessibilitySectionProps {
  theme: ThemeMode;
  onChangeTheme: (theme: ThemeMode) => void;
}

const VISION_MODES: { id: VisionMode; label: string; note: string }[] = [
  { id: 'normal', label: 'Visão Típica', note: 'Cores padrão das lixeiras de coleta seletiva.' },
  {
    id: 'protanopia',
    label: 'Protanopia',
    note: 'Dificuldade com tons de vermelho — note como Plástico e Verde se aproximam.',
  },
  {
    id: 'deuteranopia',
    label: 'Deuteranopia',
    note: 'Dificuldade com tons de verde — símbolos ColorADD e texturas mantêm a distinção.',
  },
  {
    id: 'tritanopia',
    label: 'Tritanopia',
    note: 'Dificuldade entre azul e amarelo — rótulos e hachuras evitam erros de descarte.',
  },
  {
    id: 'grayscale',
    label: 'Escala de Cinza',
    note: 'Sem nenhuma informação cromática, todas as 6 categorias seguem 100% legíveis.',
  },
];

const THEME_MODES: { id: ThemeMode; label: string; Icon: typeof Sun }[] = [
  { id: 'light', label: 'Padrão Claro', Icon: Sun },
  { id: 'dark', label: 'Tema Escuro', Icon: Moon },
  { id: 'high-contrast', label: 'Amarelo / Preto (WCAG)', Icon: Contrast },
];

const ACCESSIBILITY_PILLARS = [
  {
    icon: Eye,
    title: 'Símbolos ColorADD',
    description:
      'Código geométrico universal criado por Miguel Neiva que traduz cores em formas simples de memorizar, garantindo leitura imediata sem depender da percepção cromática.',
  },
  {
    icon: Grid,
    title: 'Padrões texturizados e alto contraste',
    description:
      'Cada categoria possui hachura exclusiva (listras diagonais, horizontais, pontilhado, grade e circuito) com razão de contraste mínima de 4,5:1 conforme a WCAG 2.1 nível AA.',
  },
  {
    icon: Volume2,
    title: 'Textos descritivos, som e vibração',
    description:
      'Identificação multimodal com leitura em voz alta do conteúdo da tela, alertas sonoros específicos por frequência e padrões táteis vibratórios no smartphone.',
  },
];

function AnimatedPercentCounter({ target }: { target: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setDisplay(target);
      return;
    }

    let frame = 0;
    const durationMs = 900;
    const start = performance.now();

    const step = (now: number) => {
      const progress = Math.min((now - start) / durationMs, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(target * eased);
      if (progress < 1) {
        frame = requestAnimationFrame(step);
      }
    };

    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [inView, target]);

  return (
    <span ref={ref} className="tabular-nums">
      {display.toFixed(1).replace('.', ',')}%
    </span>
  );
}

export function AccessibilitySection({ theme, onChangeTheme }: AccessibilitySectionProps) {
  const [visionMode, setVisionMode] = useState<VisionMode>('deuteranopia');

  const getFilterStyle = (mode: VisionMode): string | undefined => {
    if (mode === 'normal') return undefined;
    if (mode === 'grayscale') return 'grayscale(100%)';
    return `url(#eco-cvd-${mode})`;
  };

  const activeVisionInfo = VISION_MODES.find((m) => m.id === visionMode) ?? VISION_MODES[0];

  return (
    <section
      id="acessibilidade"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)] py-16 lg:py-24"
    >
      {/* Hidden SVG Color-Vision Deficiency Matrices for live accessibility preview */}
      <svg className="sr-only" aria-hidden="true">
        <defs>
          <filter id="eco-cvd-protanopia">
            <feColorMatrix
              type="matrix"
              values="0.567 0.433 0     0 0
                      0.558 0.442 0     0 0
                      0     0.242 0.758 0 0
                      0     0     0     1 0"
            />
          </filter>
          <filter id="eco-cvd-deuteranopia">
            <feColorMatrix
              type="matrix"
              values="0.625 0.375 0   0 0
                      0.7   0.3   0   0 0
                      0     0.3   0.7 0 0
                      0     0     0   1 0"
            />
          </filter>
          <filter id="eco-cvd-tritanopia">
            <feColorMatrix
              type="matrix"
              values="0.95 0.05  0     0 0
                      0    0.433 0.567 0 0
                      0    0.475 0.525 0 0
                      0    0     0     1 0"
            />
          </filter>
        </defs>
      </svg>

      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl"
        >
          <p className="text-sm font-semibold text-[var(--accent-highlight)]">
            O Problema &amp; Acessibilidade Universal
          </p>
          <h2
            className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            Quando a coleta seletiva depende apenas de cores, ela exclui pessoas com daltonismo
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
            A gestão inadequada de resíduos é agravada por sistemas baseados exclusivamente nas
            cores das lixeiras (azul para papel, vermelho para plástico, verde para vidro e amarelo
            para metal). Alinhado à WCAG 2.1 e à Lei Brasileira de Inclusão (Lei nº 13.146/2015), o
            EcoAcess Manaus foi projetado para que a cor nunca seja o único canal de informação.
          </p>
        </motion.div>

        {/* 3 Multimodal Pillars */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {ACCESSIBILITY_PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <motion.article
                key={pillar.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6"
              >
                <Icon className="h-5 w-5 text-[var(--accent-highlight)]" aria-hidden="true" />
                <h3 className="mt-4 font-display text-xl font-semibold text-[var(--text-primary)]">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {pillar.description}
                </p>
              </motion.article>
            );
          })}
        </div>

        {/* Interactive Colorblindness Matrix + Theme Mode Demonstrator */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8"
        >
          <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-subtle)] pb-6 lg:flex-row lg:items-center">
            <div>
              <h3 className="font-display text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
                Teste na prática: Simulação de Daltonismo &amp; Tema WCAG
              </h3>
              <p className="mt-1 text-sm text-[var(--text-secondary)]">{activeVisionInfo.note}</p>
            </div>

            <div className="flex flex-col gap-2 sm:items-end">
              {/* Contrast Theme Switcher (mirrors Fig 6b of prototype) */}
              <div
                role="group"
                aria-label="Modo de aparência e contraste"
                className="flex flex-wrap gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-1"
              >
                {THEME_MODES.map(({ id, label, Icon }) => {
                  const active = theme === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => onChangeTheme(id)}
                      aria-pressed={active}
                      className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-md px-3 py-1 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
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

              {/* Color Vision Deficiency Simulator */}
              <div
                role="group"
                aria-label="Modo de simulação de daltonismo"
                className="flex flex-wrap gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-1"
              >
                {VISION_MODES.map((mode) => {
                  const active = visionMode === mode.id;
                  return (
                    <button
                      key={mode.id}
                      type="button"
                      onClick={() => setVisionMode(mode.id)}
                      aria-pressed={active}
                      className={`min-h-[36px] rounded-md px-3 py-1 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-[var(--text-primary)] text-[var(--bg-canvas)]'
                          : 'text-[var(--text-secondary)] hover:bg-[var(--bg-surface-alt)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      {mode.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {WASTE_CATEGORIES.map((cat) => (
              <div
                key={cat.id}
                className="flex flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4"
              >
                <div>
                  {/* Color + Pattern Box affected by simulated color vision filter */}
                  <div
                    style={{ filter: getFilterStyle(visionMode) }}
                    className="overflow-hidden rounded-lg border border-[var(--border-subtle)] transition-[filter] duration-200"
                  >
                    <div
                      className="flex items-center justify-between px-3 py-2.5"
                      style={{
                        backgroundColor: cat.hex,
                        color: cat.accessibleTextHex,
                      }}
                    >
                      <ColorAddSymbol category={cat.id} className="h-6 w-6 shrink-0" />
                      <span className="font-mono text-[11px] font-semibold">
                        {cat.binColorName}
                      </span>
                    </div>
                    <div
                      className={`h-8 w-full bg-white ${cat.patternClass}`}
                      style={{ color: cat.hex }}
                      aria-hidden="true"
                    />
                  </div>

                  <p className="mt-3 font-display text-base font-bold text-[var(--text-primary)]">
                    {cat.name}
                  </p>
                  <p className="mt-0.5 text-xs text-[var(--text-muted)]">{cat.patternLabel}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Research & Survey Quantitative Evidence (Adjacent to Problem/Accessibility Claim) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 rounded-2xl border border-[var(--border-subtle)] bg-[#0D1F18] p-6 text-white sm:p-10"
        >
          <div className="flex flex-col justify-between gap-4 border-b border-white/15 pb-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold text-[#6EE7B7]">
                Evidência Empírica · Avaliação em Manaus (2026)
              </p>
              <h3 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Dados da Pesquisa de Campo e Validação
              </h3>
            </div>
            <p className="flex items-center gap-2 text-xs text-white/80">
              <MessageSquareText className="h-4 w-4 text-[#6EE7B7]" aria-hidden="true" />
              87 respostas válidas no formulário + 5 usuários com daltonismo (100% de autonomia)
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-3">
            {SURVEY_STATS.map((stat, idx) => (
              <div key={stat.label} className="flex flex-col justify-between">
                <div>
                  <p className="font-mono text-4xl font-bold tracking-tight text-[#6EE7B7] sm:text-5xl">
                    <AnimatedPercentCounter target={stat.value} />
                  </p>

                  {/* Accessible high-contrast progress bar */}
                  <div
                    className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-white/15"
                    role="progressbar"
                    aria-valuenow={stat.value}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-label={stat.label}
                  >
                    <motion.div
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: stat.value / 100 }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{
                        duration: 0.85,
                        delay: idx * 0.12,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      style={{ transformOrigin: 'left' }}
                      className="h-full w-full rounded-full bg-[#6EE7B7]"
                    />
                  </div>

                  <h4 className="mt-4 font-display text-lg font-semibold text-white">
                    {stat.label}
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-white/80">{stat.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
