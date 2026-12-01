import { Contrast, MessageSquareText, Moon, Sun } from 'lucide-react';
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

const VISION_MODES: { id: VisionMode; label: string; summary: string; conflict: string }[] = [
  {
    id: 'normal',
    label: 'Visão Típica',
    summary: 'Cores padrão das lixeiras de coleta seletiva (Resolução CONAMA 275/2001).',
    conflict: 'Na visão tricromata típica, Vermelho, Verde, Azul, Amarelo, Marrom e Laranja parecem bem separados.',
  },
  {
    id: 'protanopia',
    label: 'Protanopia',
    summary: 'Ausência de fotorreceptores do espectro vermelho (afeta ~1% dos homens).',
    conflict:
      'Repare na barra "Só cor": Plástico (vermelho), Vidro (verde) e Orgânico (marrom) colapsam em tons escuros muito parecidos.',
  },
  {
    id: 'deuteranopia',
    label: 'Deuteranopia',
    summary: 'Ausência ou alteração na percepção do verde — forma mais prevalente de daltonismo.',
    conflict:
      'Repare na barra "Só cor": Plástico (vermelho), Vidro (verde) e Eletrônicos (laranja) perdem contraste cromático e se misturam.',
  },
  {
    id: 'tritanopia',
    label: 'Tritanopia',
    summary: 'Dificuldade na distinção entre os espectros azul e amarelo.',
    conflict:
      'Repare na barra "Só cor": Papel (azul) e Vidro (verde) ficam próximos, enquanto Amarelo (metal) perde saturação.',
  },
  {
    id: 'grayscale',
    label: 'Acromatopsia',
    summary: 'Ausência total de percepção cromática (visão em tons de cinza).',
    conflict:
      'Sem nenhuma informação de cor, apenas os símbolos ColorADD, as hachuras exclusivas e os rótulos textuais preservam 100% do acerto.',
  },
];

const THEME_MODES: { id: ThemeMode; label: string; Icon: typeof Sun }[] = [
  { id: 'light', label: 'Padrão Claro', Icon: Sun },
  { id: 'dark', label: 'Tema Escuro', Icon: Moon },
  { id: 'high-contrast', label: 'Amarelo / Preto (WCAG)', Icon: Contrast },
];

const ACCESSIBILITY_PILLARS = [
  {
    index: 'A',
    title: 'Símbolos ColorADD para Daltônicos',
    description:
      'Sistema gráfico universal criado por Miguel Neiva que representa cores por formas geométricas simples (triângulos e barra), permitindo ao usuário daltônico identificar a lixeira exata sem depender da visão cromática.',
  },
  {
    index: 'B',
    title: 'Hachuras Exclusivas e Contraste WCAG AA',
    description:
      'Cada uma das 6 categorias recebe uma textura visual própria (diagonais, horizontais, pontilhado, grade, hachura cruzada e circuito) aliada a contraste mínimo de 4,5:1 e tema Amarelo/Preto.',
  },
  {
    index: 'C',
    title: 'Texto Claro, Áudio e Resposta Tátil',
    description:
      'Cada classificação feita pela IA exibe o nome completo da categoria, emite alerta sonoro em frequência distinta, lê a orientação em voz alta e vibra em padrão único no smartphone.',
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
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)] py-18 lg:py-26"
    >
      {/* SVG Color-Vision Deficiency Matrices */}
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
        {/* Asymmetric Problem Statement + Editorial Multimodal Ledger */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <p className="text-sm font-semibold text-[var(--accent-highlight)]">
              Foco Central · Daltonismo &amp; Redundância Visual
            </p>
            <h2
              className="mt-2 font-display text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Quando a coleta seletiva depende só da cor, ela exclui pessoas com daltonismo
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">
              O daltonismo (discromatopsia) atinge cerca de 8% dos homens e 0,5% das mulheres,
              comprometendo justamente a distinção entre vermelho, verde, azul, marrom e laranja — as
              cores-base das lixeiras da coleta seletiva. Em conformidade com a WCAG 2.1 e a Lei
              Brasileira de Inclusão (nº 13.146/2015), o EcoAcess Manaus garante 100% de autonomia sem
              depender da cor.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)] lg:col-span-7"
          >
            {ACCESSIBILITY_PILLARS.map((pillar) => (
              <div key={pillar.index} className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:gap-4">
                <div className="sm:col-span-5">
                  <span className="font-mono text-xs font-semibold text-[var(--accent-warm)]">
                    Camada {pillar.index}
                  </span>
                  <h3 className="mt-0.5 font-display text-lg font-semibold text-[var(--text-primary)]">
                    {pillar.title}
                  </h3>
                </div>
                <p className="text-sm leading-relaxed text-[var(--text-secondary)] sm:col-span-7">
                  {pillar.description}
                </p>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Interactive Colorblindness Matrix + Comparison Demonstrator */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mt-14 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8"
        >
          <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-subtle)] pb-6 lg:flex-row lg:items-start">
            <div className="max-w-xl">
              <p className="text-xs font-semibold text-[var(--accent-highlight)]">
                Comparativo Prático ao Vivo
              </p>
              <h3 className="mt-1 font-display text-xl font-semibold text-[var(--text-primary)] sm:text-2xl">
                Simulador de Daltonismo: Lixeira Só por Cor vs. EcoAcess Manaus
              </h3>
              <p className="mt-2 text-sm font-medium text-[var(--text-primary)]">
                {activeVisionInfo.summary}
              </p>
              <p className="mt-1 text-sm text-[var(--text-secondary)]">{activeVisionInfo.conflict}</p>
            </div>

            <div className="flex flex-col gap-2 sm:items-end shrink-0">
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

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
            {WASTE_CATEGORIES.map((cat) => (
              <div
                key={cat.id}
                className="flex flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4"
              >
                <div>
                  {/* Conventional Color-Only Bin Bar under CVD Simulation */}
                  <div className="mb-3">
                    <p className="mb-1 text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                      Só cor (lixeira comum)
                    </p>
                    <div
                      style={{
                        backgroundColor: cat.hex,
                        filter: getFilterStyle(visionMode),
                      }}
                      className="h-7 w-full rounded-md border border-[var(--border-subtle)] transition-[filter] duration-200"
                      title={`Cor convencional (${cat.binColorName}) vista em ${activeVisionInfo.label}`}
                    />
                  </div>

                  {/* EcoAcess Accessible Layer under CVD Simulation */}
                  <div>
                    <p className="mb-1 text-[10px] font-semibold uppercase tracking-wider text-[var(--accent-highlight)]">
                      Com EcoAcess (ColorADD)
                    </p>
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
                  </div>

                  <p className="mt-3 font-display text-base font-semibold text-[var(--text-primary)]">
                    {cat.name}
                  </p>
                  <p className="mt-0.5 text-xs text-[var(--text-muted)]">{cat.patternLabel}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Deep Canopy Full-Width Empirical Survey Showcase */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 rounded-2xl border border-[var(--border-subtle)] bg-[#071510] p-6 text-white sm:p-10"
        >
          <div className="flex flex-col justify-between gap-4 border-b border-white/15 pb-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold text-[#5FE3A8]">
                Evidência Empírica · Avaliação em Manaus (2026)
              </p>
              <h3 className="mt-1.5 font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                Dados da Pesquisa de Campo e Validação
              </h3>
            </div>
            <p className="flex items-center gap-2 text-xs text-white/80">
              <MessageSquareText className="h-4 w-4 text-[#5FE3A8]" aria-hidden="true" />
              87 respostas válidas no formulário + 5 usuários com daltonismo (100% de autonomia)
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-8 divide-y divide-white/10 lg:grid-cols-3 lg:divide-x lg:divide-y-0">
            {SURVEY_STATS.map((stat, idx) => (
              <div
                key={stat.label}
                className={`pt-6 lg:pt-0 ${idx > 0 ? 'lg:pl-8' : ''}`}
              >
                <p className="font-mono text-4xl font-semibold tracking-tight text-[#5FE3A8] sm:text-5xl">
                  <AnimatedPercentCounter target={stat.value} />
                </p>

                <div
                  className="mt-4 h-2 w-full overflow-hidden rounded-full bg-white/15"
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
                    className="h-full w-full rounded-full bg-[#5FE3A8]"
                  />
                </div>

                <h4 className="mt-4 font-display text-lg font-semibold text-white">
                  {stat.label}
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-white/80">{stat.detail}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
