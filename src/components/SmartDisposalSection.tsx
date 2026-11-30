import { Camera, Cpu, Layers, Navigation, Vibrate, Volume2 } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { AI_PIPELINE_STEPS, WASTE_CATEGORIES, type WasteCategory } from '../data/ecoData';
import { ColorAddSymbol } from './ColorAddSymbol';

const STEP_ICONS = [Camera, Cpu, Layers, Navigation];

function playCategoryTone(freqHz: number) {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freqHz, ctx.currentTime);
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.25);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.26);
  } catch {
    // Audio playback skipped if blocked by browser policy
  }
}

export function SmartDisposalSection() {
  const [selectedCategory, setSelectedCategory] = useState<WasteCategory>(WASTE_CATEGORIES[0]);
  const [audioPlayed, setAudioPlayed] = useState(false);

  const handleSelectCategory = (cat: WasteCategory) => {
    setSelectedCategory(cat);
    setAudioPlayed(false);
  };

  const handlePlayCue = () => {
    playCategoryTone(selectedCategory.audioFreqHz);
    if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
      try {
        navigator.vibrate([90, 60, 90]);
      } catch {
        // Ignore on desktop browsers
      }
    }
    setAudioPlayed(true);
    setTimeout(() => setAudioPlayed(false), 1400);
  };

  return (
    <section
      id="descarte-ia"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl"
        >
          <p className="text-sm font-semibold text-[var(--accent-highlight)]">
            Inteligência Artificial &amp; Teoria dos Grafos
          </p>
          <h2
            className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            O Descarte Inteligente com Visão Computacional On-Device
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
            O aplicativo utiliza Deep Learning com{' '}
            <strong className="font-semibold text-[var(--text-primary)]">MobileNetV3</strong>{' '}
            otimizado em{' '}
            <strong className="font-semibold text-[var(--text-primary)]">TensorFlow Lite</strong>{' '}
            para reconhecer resíduos diretamente no smartphone, combinando privacidade, baixa
            latência e roteamento inteligente até o Ponto de Entrega Voluntária mais próximo.
          </p>
        </motion.div>

        {/* 4-Step Minimalist Pipeline */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {AI_PIPELINE_STEPS.map((step, idx) => {
            const Icon = STEP_ICONS[idx];
            return (
              <motion.article
                key={step.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-6"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-sm font-semibold text-[var(--accent-highlight)] tabular-nums">
                      {step.number}.
                    </span>
                    <Icon className="h-5 w-5 text-[var(--text-secondary)]" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-display text-xl font-semibold text-[var(--text-primary)]">
                    {step.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[var(--text-muted)]">
                    {step.subtitle}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {step.description}
                  </p>
                </div>
                <div className="mt-5 border-t border-[var(--border-subtle)] pt-3">
                  <p className="font-mono text-xs font-medium text-[var(--text-primary)] tabular-nums">
                    {step.metric}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Interactive Classification & Dijkstra Route Demonstrator */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mt-14 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-6 sm:p-8"
        >
          <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-subtle)] pb-6 lg:flex-row lg:items-end">
            <div>
              <h3 className="font-display text-2xl font-bold text-[var(--text-primary)]">
                Simulador das 6 Categorias Classificadas
              </h3>
              <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
                Selecione uma amostra real de Manaus para inspecionar a classificação MobileNetV3,
                o símbolo ColorADD, a textura tátil e a rota calculada pelo Algoritmo de Dijkstra.
              </p>
            </div>
            <p className="font-mono text-xs text-[var(--text-muted)] tabular-nums whitespace-nowrap shrink-0">
              Acurácia global: 88% · Fluxo completo: 2,5 s
            </p>
          </div>

          {/* Interactive Category Selector Tabs */}
          <div
            role="tablist"
            aria-label="Categorias de resíduos classificadas pela IA"
            className="mt-6 flex flex-wrap gap-2"
          >
            {WASTE_CATEGORIES.map((cat) => {
              const isSelected = cat.id === selectedCategory.id;
              return (
                <button
                  key={cat.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => handleSelectCategory(cat)}
                  className={`inline-flex min-h-[42px] items-center gap-2 rounded-lg border px-4 py-2 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)] text-[var(--accent-on-primary)]'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--accent-primary)]'
                  }`}
                >
                  <ColorAddSymbol category={cat.id} className="h-4 w-4 shrink-0" />
                  <span>{cat.name}</span>
                </button>
              );
            })}
          </div>

          {/* Selected Category Result View */}
          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Left: Visual Identity + ColorADD + Hatch Pattern */}
            <div className="flex flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 lg:col-span-5">
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-medium text-[var(--text-muted)]">
                      Amostra detectada · Confiança {selectedCategory.confidence}
                    </p>
                    <h4 className="mt-1 font-display text-2xl font-bold text-[var(--text-primary)]">
                      {selectedCategory.name}
                    </h4>
                    <p className="mt-0.5 text-sm text-[var(--text-secondary)]">
                      {selectedCategory.sampleItem}
                    </p>
                  </div>
                  <div
                    className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl"
                    style={{
                      backgroundColor: selectedCategory.hex,
                      color: selectedCategory.accessibleTextHex,
                    }}
                  >
                    <ColorAddSymbol category={selectedCategory.id} className="h-8 w-8" />
                  </div>
                </div>

                {/* Tactile Hatch Swatch */}
                <div className="mt-5">
                  <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
                    <span>Padrão texturizado: {selectedCategory.patternLabel}</span>
                    <span>Cor convencional: {selectedCategory.binColorName}</span>
                  </div>
                  <div
                    className={`mt-2 h-14 w-full rounded-lg border border-[var(--border-subtle)] bg-white ${selectedCategory.patternClass}`}
                    style={{ color: selectedCategory.hex }}
                    aria-label={`Padrão visual ${selectedCategory.patternLabel} para ${selectedCategory.name}`}
                  />
                  <p className="mt-2 text-xs font-medium text-[var(--text-primary)]">
                    {selectedCategory.colorAddLabel}
                  </p>
                </div>
              </div>

              <div className="mt-5 border-t border-[var(--border-subtle)] pt-4">
                <p className="text-xs font-semibold text-[var(--text-primary)]">
                  Orientação de descarte
                </p>
                <p className="mt-1 text-sm text-[var(--text-secondary)]">
                  {selectedCategory.disposalTip}
                </p>
              </div>
            </div>

            {/* Right: Dijkstra Route & Multimodal Output */}
            <div className="flex flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 lg:col-span-7">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs font-semibold text-[var(--accent-highlight)]">
                    Recomendação via Algoritmo de Dijkstra (PostGIS)
                  </p>
                  <span className="font-mono text-xs text-[var(--text-muted)] tabular-nums">
                    Distância: {selectedCategory.distanceKm} · {selectedCategory.estimatedTime}
                  </span>
                </div>

                <h4 className="mt-2 font-display text-xl font-bold text-[var(--text-primary)]">
                  {selectedCategory.recommendedPev}
                </h4>
                <p className="mt-1 text-sm text-[var(--text-secondary)]">
                  {selectedCategory.pevAddress}
                </p>

                {/* Minimalist Route Graph Trace */}
                <div className="mt-5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4">
                  <p className="text-xs font-medium text-[var(--text-muted)]">
                    Caminho mínimo calculado no grafo de PEVs
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-2 text-xs font-medium text-[var(--text-primary)]">
                    <span className="rounded border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1">
                      Sua posição (GPS)
                    </span>
                    <span aria-hidden="true" className="text-[var(--accent-highlight)]">
                      ──▶
                    </span>
                    <span className="rounded border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1">
                      Filtro PostGIS: {selectedCategory.name}
                    </span>
                    <span aria-hidden="true" className="text-[var(--accent-highlight)]">
                      ──▶
                    </span>
                    <span className="rounded border border-[var(--accent-primary)] bg-[var(--accent-primary)] px-2.5 py-1 text-[var(--accent-on-primary)]">
                      {selectedCategory.recommendedPev}
                    </span>
                  </div>
                </div>
              </div>

              {/* Multimodal Feedback Row */}
              <div className="mt-6 flex flex-col justify-between gap-4 border-t border-[var(--border-subtle)] pt-5 sm:flex-row sm:items-center">
                <div className="space-y-1 text-xs text-[var(--text-secondary)]">
                  <p className="flex items-center gap-2 font-medium text-[var(--text-primary)]">
                    <Vibrate
                      className="h-4 w-4 text-[var(--accent-highlight)]"
                      aria-hidden="true"
                    />
                    Retorno tátil: {selectedCategory.vibrationPattern}
                  </p>
                  <p className="flex items-center gap-2">
                    <Volume2
                      className="h-4 w-4 text-[var(--accent-highlight)]"
                      aria-hidden="true"
                    />
                    Retorno sonoro distinto: {selectedCategory.audioFreqHz} Hz + leitura em voz alta
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handlePlayCue}
                  className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg border border-[var(--accent-primary)] bg-[var(--accent-soft)] px-4 py-2 text-xs font-semibold text-[var(--accent-highlight)] transition-colors hover:bg-[var(--accent-primary)] hover:text-[var(--accent-on-primary)] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Volume2 className="h-4 w-4" aria-hidden="true" />
                  {audioPlayed ? 'Sinal sonoro emitido' : 'Testar sinal sonoro'}
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
