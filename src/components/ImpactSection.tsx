import { Globe2, Leaf, MapPinned } from 'lucide-react';
import { motion } from 'motion/react';

const GRAPH_NODES = [
  { id: 'user', label: 'Largo de São Sebastião', x: 70, y: 185, active: true, kind: 'Origem' },
  { id: 'n2', label: 'Centro Histórico', x: 185, y: 125, active: true, kind: 'Via' },
  { id: 'n3', label: 'Cachoeirinha', x: 195, y: 235, active: false, kind: 'PEV' },
  { id: 'n4', label: 'Praça 14 de Janeiro', x: 310, y: 165, active: true, kind: 'Via' },
  { id: 'n5', label: 'Parque dos Bilhares', x: 430, y: 105, active: true, kind: 'PEV Destino' },
  { id: 'n6', label: 'Parque Sumaúma', x: 455, y: 225, active: false, kind: 'PEV' },
];

const GRAPH_EDGES = [
  { from: 'user', to: 'n2', active: true, weight: '0,8 km' },
  { from: 'user', to: 'n3', active: false, weight: '1,9 km' },
  { from: 'n2', to: 'n4', active: true, weight: '0,9 km' },
  { from: 'n3', to: 'n4', active: false, weight: '1,4 km' },
  { from: 'n4', to: 'n5', active: true, weight: '0,4 km' },
  { from: 'n4', to: 'n6', active: false, weight: '3,7 km' },
];

export function ImpactSection() {
  const getNode = (id: string) => GRAPH_NODES.find((n) => n.id === id)!;

  return (
    <section
      id="impacto-ods"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left Column: UN SDGs & Manaus Environmental Context */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <p className="text-sm font-semibold text-[var(--accent-highlight)]">
              Impacto Ambiental, Social &amp; Educação
            </p>
            <h2
              className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Alinhado aos Objetivos de Desenvolvimento Sustentável da ONU
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">
              Em Manaus, foram coletadas{' '}
              <strong className="font-semibold text-[var(--text-primary)]">
                870.648 toneladas
              </strong>{' '}
              de resíduos sólidos urbanos em 2024. Ao orientar o cidadão sobre o preparo correto do
              material e conectar cada usuário aos Pontos de Entrega Voluntária validados pela
              SEMULSP, o EcoAcess Manaus promove educação ambiental prática e cidadania inclusiva.
            </p>

            {/* ODS 11 & ODS 13 Cards */}
            <div className="mt-8 space-y-4">
              <article className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-5">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#D97706] font-mono text-sm font-bold text-white">
                    11
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <Globe2
                        className="h-4 w-4 text-[var(--accent-highlight)]"
                        aria-hidden="true"
                      />
                      <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
                        ODS 11 · Cidades e Comunidades Sustentáveis
                      </h3>
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                      Conecta os moradores de Manaus aos PEVs e serviços de coleta seletiva,
                      apoiando uma gestão urbana mais organizada, inclusiva e acessível.
                    </p>
                  </div>
                </div>
              </article>

              <article className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-5">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#0F6B43] font-mono text-sm font-bold text-white">
                    13
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <Leaf
                        className="h-4 w-4 text-[var(--accent-highlight)]"
                        aria-hidden="true"
                      />
                      <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
                        ODS 13 · Ação Contra a Mudança Global do Clima
                      </h3>
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                      Incentiva a reciclagem e reduz o envio inadequado a aterros, mitigando as
                      emissões de metano (CH₄) — gás de efeito estufa com potencial cerca de 28×
                      superior ao do CO₂ em 100 anos.
                    </p>
                  </div>
                </div>
              </article>
            </div>
          </motion.div>

          {/* Right Column: 30 PEVs Manaus Spatial Graph Showcase */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-6 sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold text-[var(--accent-highlight)]">
                    Rede Geoespacial em Manaus
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-bold text-[var(--text-primary)]">
                    30 PEVs Modelados em Grafo Ponderado
                  </h3>
                </div>
                <MapPinned
                  className="h-6 w-6 shrink-0 text-[var(--accent-highlight)]"
                  aria-hidden="true"
                />
              </div>

              <p className="mt-2 text-sm text-[var(--text-secondary)]">
                Cada Ponto de Entrega Voluntária cadastrado pela SEMULSP atua como vértice (V) e as
                vias urbanas formam arestas ponderadas (A) por distância e compatibilidade de
                resíduo.
              </p>

              {/* Schematic SVG Graph of Manaus PEV Network */}
              <div className="mt-6 overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[#0D1F18] p-4">
                <svg
                  viewBox="0 0 530 280"
                  className="h-auto w-full"
                  role="img"
                  aria-label="Representação esquemática do grafo de PEVs de Manaus com menor caminho calculado pelo Algoritmo de Dijkstra"
                >
                  {/* Subtle coordinate grid */}
                  <g stroke="rgba(255,255,255,0.06)" strokeWidth="1">
                    <line x1="0" y1="70" x2="530" y2="70" />
                    <line x1="0" y1="140" x2="530" y2="140" />
                    <line x1="0" y1="210" x2="530" y2="210" />
                    <line x1="130" y1="0" x2="130" y2="280" />
                    <line x1="265" y1="0" x2="265" y2="280" />
                    <line x1="400" y1="0" x2="400" y2="280" />
                  </g>

                  {/* Edges */}
                  {GRAPH_EDGES.map((edge) => {
                    const a = getNode(edge.from);
                    const b = getNode(edge.to);
                    const mx = (a.x + b.x) / 2;
                    const my = (a.y + b.y) / 2;
                    return (
                      <g key={`${edge.from}-${edge.to}`}>
                        <line
                          x1={a.x}
                          y1={a.y}
                          x2={b.x}
                          y2={b.y}
                          stroke={edge.active ? '#6EE7B7' : 'rgba(255,255,255,0.22)'}
                          strokeWidth={edge.active ? 3 : 1.5}
                          strokeDasharray={edge.active ? undefined : '5 5'}
                        />
                        <rect
                          x={mx - 20}
                          y={my - 10}
                          width="40"
                          height="18"
                          rx="4"
                          fill="#0D1F18"
                          stroke={edge.active ? '#6EE7B7' : 'rgba(255,255,255,0.2)'}
                          strokeWidth="1"
                        />
                        <text
                          x={mx}
                          y={my + 3}
                          textAnchor="middle"
                          fill={edge.active ? '#6EE7B7' : 'rgba(255,255,255,0.65)'}
                          fontSize="9"
                          fontFamily="JetBrains Mono, monospace"
                        >
                          {edge.weight}
                        </text>
                      </g>
                    );
                  })}

                  {/* Nodes */}
                  {GRAPH_NODES.map((node) => (
                    <g key={node.id}>
                      <circle
                        cx={node.x}
                        cy={node.y}
                        r={node.kind === 'PEV Destino' || node.kind === 'Origem' ? 9 : 6.5}
                        fill={node.active ? '#6EE7B7' : '#334D42'}
                        stroke="#0D1F18"
                        strokeWidth="2.5"
                      />
                      <text
                        x={node.x}
                        y={node.y - 14}
                        textAnchor="middle"
                        fill="#FFFFFF"
                        fontSize="10.5"
                        fontWeight={node.active ? '600' : '400'}
                        fontFamily="Plus Jakarta Sans, sans-serif"
                      >
                        {node.label}
                      </text>
                    </g>
                  ))}
                </svg>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3 text-xs text-white/80">
                  <span>Menor rota Dijkstra: 2,1 km · Complexidade O((V + A) log V)</span>
                  <span className="font-mono text-[#6EE7B7] tabular-nums">
                    Consulta espacial &lt; 1 s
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
