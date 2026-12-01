import { Vibrate, Volume2 } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { AI_PIPELINE_STEPS, WASTE_CATEGORIES, type WasteCategory } from '../data/ecoData';
import { ColorAddSymbol } from './ColorAddSymbol';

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
    // Audio playback skipped if blocked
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
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] py-18 lg:py-26"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        {/* Asymmetric Split: Editorial Numbered Pipeline (Left) + Live AI & Dijkstra Console (Right) */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left 5 cols: Editorial intro + hairline-separated 4 steps */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <p className="text-sm font-semibold text-[var(--accent-highlight)]">
              IA Aplicada ao Daltonismo &amp; Teoria dos Grafos
            </p>
            <h2
              className="mt-2 font-display text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Da foto do resíduo ao descarte acessível para daltônicos em 2,5 s
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">
              O classificador utiliza visão computacional com{' '}
              <strong className="font-semibold text-[var(--text-primary)]">MobileNetV3</strong> e{' '}
              <strong className="font-semibold text-[var(--text-primary)]">TensorFlow Lite</strong>{' '}
              no próprio smartphone e converte cada detecção em{' '}
              <strong className="font-semibold text-[var(--text-primary)]">
                símbolo ColorADD, hachura, texto, áudio e vibração
              </strong>
              , eliminando erros causados pela confusão entre cores de lixeiras.
            </p>

            {/* Open editorial numbered ledger instead of 4 identical grid boxes */}
            <ol className="mt-9 divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
              {AI_PIPELINE_STEPS.map((step) => (
                <li key={step.number} className="py-5">
                  <div className="flex items-baseline justify-between gap-4">
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-xs font-semibold text-[var(--accent-warm)] tabular-nums">
                        {step.number}
                      </span>
                      <h3 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                        {step.title}
                      </h3>
                    </div>
                    <span className="font-mono text-xs text-[var(--text-muted)] tabular-nums whitespace-nowrap shrink-0">
                      {step.metric}
                    </span>
                  </div>
                  <p className="mt-2 pl-7 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {step.description}
                  </p>
                </li>
              ))}
            </ol>
          </motion.div>

          {/* Right 7 cols: Interactive 6-Category Classifier & Dijkstra Route Console */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-6 sm:p-8 lg:col-span-7"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--border-subtle)] pb-5">
              <div>
                <h3 className="font-display text-2xl font-semibold text-[var(--text-primary)]">
                  Laboratório Inclusivo das 6 Categorias
                </h3>
                <p className="mt-1 text-sm text-[var(--text-secondary)]">
                  Toque em um resíduo para ver como a IA substitui a cor da lixeira por símbolos
                  ColorADD, hachuras e rota por Dijkstra.
                </p>
              </div>
              <span className="font-mono text-xs text-[var(--accent-highlight)] tabular-nums">
                88% acurácia · 6 classes
              </span>
            </div>

            {/* Category Selector */}
            <div
              role="tablist"
              aria-label="Categorias de resíduos classificadas pela IA"
              className="mt-5 flex flex-wrap gap-2"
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
                    className={`inline-flex min-h-[42px] items-center gap-2 rounded-lg border px-3.5 py-2 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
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

            {/* Specimen Display */}
            <div className="mt-6 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-xs text-[var(--text-muted)] tabular-nums">
                    Confiança MobileNetV3: {selectedCategory.confidence} · Cor convencional:{' '}
                    {selectedCategory.binColorName}
                  </p>
                  <h4 className="mt-1.5 font-display text-2xl font-semibold text-[var(--text-primary)]">
                    {selectedCategory.name} — {selectedCategory.sampleItem}
                  </h4>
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

              {/* Full-width Tactile Pattern Strip */}
              <div className="mt-5">
                <div
                  className={`h-16 w-full rounded-lg border border-[var(--border-subtle)] bg-white ${selectedCategory.patternClass}`}
                  style={{ color: selectedCategory.hex }}
                  aria-label={`Padrão visual ${selectedCategory.patternLabel} para ${selectedCategory.name}`}
                />
                <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-medium text-[var(--text-primary)]">
                    {selectedCategory.colorAddLabel}
                  </span>
                  <span className="text-[var(--text-muted)]">
                    Hachura: {selectedCategory.patternLabel}
                  </span>
                </div>
              </div>

              <p className="mt-5 border-t border-[var(--border-subtle)] pt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                <strong className="font-semibold text-[var(--text-primary)]">
                  Preparo recomendado:
                </strong>{' '}
                {selectedCategory.disposalTip}
              </p>

              {/* Dijkstra PEV Destination */}
              <div className="mt-5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="text-xs font-semibold text-[var(--accent-highlight)]">
                    Destino calculado por Dijkstra (PostGIS)
                  </p>
                  <span className="font-mono text-xs text-[var(--text-primary)] tabular-nums">
                    {selectedCategory.distanceKm} · {selectedCategory.estimatedTime}
                  </span>
                </div>
                <p className="mt-1 font-display text-lg font-semibold text-[var(--text-primary)]">
                  {selectedCategory.recommendedPev}
                </p>
                <p className="text-xs text-[var(--text-secondary)]">
                  {selectedCategory.pevAddress}
                </p>
              </div>

              {/* Multimodal Audio & Vibration Bar */}
              <div className="mt-5 flex flex-col justify-between gap-4 border-t border-[var(--border-subtle)] pt-4 sm:flex-row sm:items-center">
                <div className="space-y-1 text-xs text-[var(--text-secondary)]">
                  <p className="flex items-center gap-2 font-medium text-[var(--text-primary)]">
                    <Vibrate
                      className="h-4 w-4 text-[var(--accent-highlight)]"
                      aria-hidden="true"
                    />
                    Vibração: {selectedCategory.vibrationPattern}
                  </p>
                  <p className="flex items-center gap-2">
                    <Volume2
                      className="h-4 w-4 text-[var(--accent-highlight)]"
                      aria-hidden="true"
                    />
                    Sinal sonoro exclusivo ({selectedCategory.audioFreqHz} Hz) + leitura por voz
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
          </motion.div>
        </div>
      </div>
    </section>
  );
}
