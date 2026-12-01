import { MapPinned } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';

interface RoutePreset {
  id: string;
  label: string;
  distance: string;
  activeNodes: string[];
  activeEdges: string[];
}

const ROUTE_PRESETS: RoutePreset[] = [
  {
    id: 'bilhares',
    label: 'PEV Parque dos Bilhares',
    distance: '2,1 km · 6 min',
    activeNodes: ['user', 'n2', 'n4', 'n5'],
    activeEdges: ['user-n2', 'n2-n4', 'n4-n5'],
  },
  {
    id: 'sumauma',
    label: 'PEV Parque Sumaúma',
    distance: '5,4 km · 14 min',
    activeNodes: ['user', 'n2', 'n4', 'n6'],
    activeEdges: ['user-n2', 'n2-n4', 'n4-n6'],
  },
  {
    id: 'cachoeirinha',
    label: 'PEV Cachoeirinha',
    distance: '1,9 km · 5 min',
    activeNodes: ['user', 'n3'],
    activeEdges: ['user-n3'],
  },
];

const GRAPH_NODES = [
  { id: 'user', label: 'Largo de São Sebastião', x: 78, y: 185, terminal: true },
  { id: 'n2', label: 'Centro Histórico', x: 185, y: 125, terminal: false },
  { id: 'n3', label: 'PEV Cachoeirinha', x: 195, y: 238, terminal: true },
  { id: 'n4', label: 'Praça 14 de Janeiro', x: 310, y: 165, terminal: false },
  { id: 'n5', label: 'PEV Parque dos Bilhares', x: 425, y: 100, terminal: true },
  { id: 'n6', label: 'PEV Parque Sumaúma', x: 445, y: 228, terminal: true },
];

const GRAPH_EDGES = [
  { id: 'user-n2', from: 'user', to: 'n2', weight: '0,8 km' },
  { id: 'user-n3', from: 'user', to: 'n3', weight: '1,9 km' },
  { id: 'n2-n4', from: 'n2', to: 'n4', weight: '0,9 km' },
  { id: 'n3-n4', from: 'n3', to: 'n4', weight: '1,4 km' },
  { id: 'n4-n5', from: 'n4', to: 'n5', weight: '0,4 km' },
  { id: 'n4-n6', from: 'n4', to: 'n6', weight: '3,7 km' },
];

export function ImpactSection() {
  const [selectedRoute, setSelectedRoute] = useState<RoutePreset>(ROUTE_PRESETS[0]);
  const getNode = (id: string) => GRAPH_NODES.find((n) => n.id === id)!;

  return (
    <section
      id="impacto-ods"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] py-18 lg:py-26"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Oversized Manaus Scale Callout + Hairline ODS 11 & 13 */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <p className="text-sm font-semibold text-[var(--accent-highlight)]">
              Impacto Ambiental, Social &amp; Educação
            </p>
            <h2
              className="mt-2 font-display text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Alinhamento aos ODS 11 e 13 da ONU em Manaus
            </h2>

            {/* Bold Editorial Typographic Figures */}
            <div className="mt-7 grid grid-cols-2 gap-6 border-y border-[var(--border-subtle)] py-5">
              <div>
                <p className="font-mono text-2xl font-semibold text-[var(--text-primary)] tabular-nums sm:text-3xl">
                  870.648 t
                </p>
                <p className="mt-1 text-xs text-[var(--text-muted)]">
                  Resíduos coletados em Manaus (2024)
                </p>
              </div>
              <div>
                <p className="font-mono text-2xl font-semibold text-[var(--accent-warm)] tabular-nums sm:text-3xl">
                  28× CO₂
                </p>
                <p className="mt-1 text-xs text-[var(--text-muted)]">
                  Potencial de aquecimento do metano (CH₄)
                </p>
              </div>
            </div>

            {/* Clean Hairline ODS Entries */}
            <div className="divide-y divide-[var(--border-subtle)] border-b border-[var(--border-subtle)]">
              <article className="py-5">
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-sm font-bold text-[#D97706]">ODS 11</span>
                  <h3 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                    Cidades e Comunidades Sustentáveis
                  </h3>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  Conecta os moradores de Manaus aos 30 Pontos de Entrega Voluntária modelados e
                  serviços validados pela SEMULSP, promovendo gestão urbana mais inclusiva.
                </p>
              </article>

              <article className="py-5">
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-sm font-bold text-[var(--accent-highlight)]">
                    ODS 13
                  </span>
                  <h3 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                    Ação Contra a Mudança Global do Clima
                  </h3>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  Apoia a destinação correta e a educação ambiental prática, reduzindo o envio
                  inadequado de recicláveis e orgânicos a aterros e as emissões de metano.
                </p>
              </article>
            </div>
          </motion.div>

          {/* Right Column: Interactive 30 PEVs Manaus Spatial Graph */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-6 sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold text-[var(--accent-highlight)]">
                    Rede Geoespacial em Manaus
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-semibold text-[var(--text-primary)]">
                    30 PEVs Modelados em Grafo Ponderado
                  </h3>
                </div>
                <MapPinned
                  className="h-6 w-6 shrink-0 text-[var(--accent-highlight)]"
                  aria-hidden="true"
                />
              </div>

              <p className="mt-2 text-sm text-[var(--text-secondary)]">
                Selecione um destino no subgrafo demonstrativo abaixo para visualizar o caminho
                mínimo calculado pelo Algoritmo de Dijkstra a partir do Largo de São Sebastião:
              </p>

              {/* Route Selector Buttons */}
              <div
                role="group"
                aria-label="Selecionar rota de destino no grafo de Manaus"
                className="mt-4 flex flex-wrap gap-2"
              >
                {ROUTE_PRESETS.map((preset) => {
                  const active = preset.id === selectedRoute.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => setSelectedRoute(preset)}
                      aria-pressed={active}
                      className={`min-h-[38px] rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)] text-[var(--accent-on-primary)]'
                          : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--accent-primary)]'
                      }`}
                    >
                      {preset.label}
                    </button>
                  );
                })}
              </div>

              {/* Schematic SVG Graph of Manaus PEV Network */}
              <div className="mt-5 overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[#071510] p-4">
                <svg
                  viewBox="0 0 530 280"
                  className="h-auto w-full"
                  role="img"
                  aria-label={`Grafo de PEVs de Manaus destacando rota para ${selectedRoute.label}`}
                >
                  <g stroke="rgba(255,255,255,0.06)" strokeWidth="1">
                    <line x1="0" y1="70" x2="530" y2="70" />
                    <line x1="0" y1="140" x2="530" y2="140" />
                    <line x1="0" y1="210" x2="530" y2="210" />
                    <line x1="130" y1="0" x2="130" y2="280" />
                    <line x1="265" y1="0" x2="265" y2="280" />
                    <line x1="400" y1="0" x2="400" y2="280" />
                  </g>

                  {GRAPH_EDGES.map((edge) => {
                    const a = getNode(edge.from);
                    const b = getNode(edge.to);
                    const mx = (a.x + b.x) / 2;
                    const my = (a.y + b.y) / 2;
                    const active = selectedRoute.activeEdges.includes(edge.id);
                    return (
                      <g key={edge.id}>
                        <line
                          x1={a.x}
                          y1={a.y}
                          x2={b.x}
                          y2={b.y}
                          stroke={active ? '#5FE3A8' : 'rgba(255,255,255,0.22)'}
                          strokeWidth={active ? 3.2 : 1.5}
                          strokeDasharray={active ? undefined : '5 5'}
                        />
                        <rect
                          x={mx - 20}
                          y={my - 10}
                          width="40"
                          height="18"
                          rx="4"
                          fill="#071510"
                          stroke={active ? '#5FE3A8' : 'rgba(255,255,255,0.2)'}
                          strokeWidth="1"
                        />
                        <text
                          x={mx}
                          y={my + 3}
                          textAnchor="middle"
                          fill={active ? '#5FE3A8' : 'rgba(255,255,255,0.65)'}
                          fontSize="9"
                          fontFamily="JetBrains Mono, monospace"
                        >
                          {edge.weight}
                        </text>
                      </g>
                    );
                  })}

                  {GRAPH_NODES.map((node) => {
                    const active = selectedRoute.activeNodes.includes(node.id);
                    return (
                      <g key={node.id}>
                        <circle
                          cx={node.x}
                          cy={node.y}
                          r={node.terminal ? 8.5 : 6}
                          fill={active ? '#5FE3A8' : '#2C4238'}
                          stroke="#071510"
                          strokeWidth="2.5"
                        />
                        <text
                          x={node.x}
                          y={node.y - 14}
                          textAnchor="middle"
                          fill="#FFFFFF"
                          fontSize="10.5"
                          fontWeight={active ? '600' : '400'}
                          fontFamily="Plus Jakarta Sans, sans-serif"
                        >
                          {node.label}
                        </text>
                      </g>
                    );
                  })}
                </svg>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3 text-xs text-white/80">
                  <span>
                    Rota ativa: <strong className="text-white">{selectedRoute.label}</strong> (
                    {selectedRoute.distance})
                  </span>
                  <span className="font-mono text-[#5FE3A8] tabular-nums">
                    Dijkstra O((V + A) log V) · &lt; 1 s
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
