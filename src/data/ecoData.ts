export const ANDROID_RELEASE_URL =
  'https://github.com/jotamarks18faculdade/EcoAcessManaus/releases/tag/v1.0.0';

export type WasteCategoryId =
  | 'plastico'
  | 'vidro'
  | 'metal'
  | 'papel'
  | 'organico'
  | 'eletronico';

export interface WasteCategory {
  id: WasteCategoryId;
  name: string;
  sampleItem: string;
  binColorName: string;
  hex: string;
  accessibleTextHex: string;
  patternClass: string;
  patternLabel: string;
  colorAddLabel: string;
  disposalTip: string;
  recommendedPev: string;
  pevAddress: string;
  distanceKm: string;
  estimatedTime: string;
  confidence: string;
  audioFreqHz: number;
  vibrationPattern: string;
}

export const WASTE_CATEGORIES: WasteCategory[] = [
  {
    id: 'plastico',
    name: 'Plástico',
    sampleItem: 'Garrafa PET Guaraná Baré 2L',
    binColorName: 'Vermelho',
    hex: '#C82333',
    accessibleTextHex: '#FFFFFF',
    patternClass: 'pattern-diagonal',
    patternLabel: 'Listras Diagonais',
    colorAddLabel: 'ColorADD Vermelho (Triângulo Superior)',
    disposalTip: 'Retire o excesso de líquido, enxágue rapidamente e comprima a embalagem.',
    recommendedPev: 'PEV Parque dos Bilhares',
    pevAddress: 'Av. Constantino Nery, s/n · Chapada, Manaus',
    distanceKm: '2,1 km',
    estimatedTime: '6 min',
    confidence: '92%',
    audioFreqHz: 523,
    vibrationPattern: '2 pulsos curtos (120 ms)',
  },
  {
    id: 'vidro',
    name: 'Vidro',
    sampleItem: 'Garrafa de Vidro Transparente',
    binColorName: 'Verde',
    hex: '#0F6B43',
    accessibleTextHex: '#FFFFFF',
    patternClass: 'pattern-grid',
    patternLabel: 'Grade Ortogonal',
    colorAddLabel: 'ColorADD Verde (Triângulo + Barra)',
    disposalTip: 'Remova tampas metálicas e proteja eventuais bordas cortantes antes do envio.',
    recommendedPev: 'Ecoponto Municipal Redenção',
    pevAddress: 'Rua Olinda, s/n · Redenção, Manaus',
    distanceKm: '3,4 km',
    estimatedTime: '9 min',
    confidence: '86%',
    audioFreqHz: 659,
    vibrationPattern: '1 pulso longo (280 ms)',
  },
  {
    id: 'metal',
    name: 'Metal',
    sampleItem: 'Lata de Alumínio 350 ml',
    binColorName: 'Amarelo',
    hex: '#B57B00',
    accessibleTextHex: '#FFFFFF',
    patternClass: 'pattern-dots',
    patternLabel: 'Pontilhado Denso',
    colorAddLabel: 'ColorADD Amarelo (Barra Diagonal)',
    disposalTip: 'Drene todo o líquido residual e aperte a lata para otimizar o volume.',
    recommendedPev: 'PEV Parque Estadual Sumaúma',
    pevAddress: 'Av. Noel Nutels, s/n · Cidade Nova, Manaus',
    distanceKm: '4,8 km',
    estimatedTime: '13 min',
    confidence: '91%',
    audioFreqHz: 440,
    vibrationPattern: '3 pulsos rápidos (80 ms)',
  },
  {
    id: 'papel',
    name: 'Papel',
    sampleItem: 'Caixa de Papelão Ondulado',
    binColorName: 'Azul',
    hex: '#1455A3',
    accessibleTextHex: '#FFFFFF',
    patternClass: 'pattern-horizontal',
    patternLabel: 'Listras Horizontais',
    colorAddLabel: 'ColorADD Azul (Triângulo Inferior)',
    disposalTip: 'Mantenha seco, remova fitas adesivas largas e dobre a caixa até ficar plana.',
    recommendedPev: 'PEV Centro Histórico · Largo',
    pevAddress: 'Entorno do Largo de São Sebastião · Centro, Manaus',
    distanceKm: '0,6 km',
    estimatedTime: '3 min',
    confidence: '89%',
    audioFreqHz: 392,
    vibrationPattern: '1 pulso médio (180 ms)',
  },
  {
    id: 'organico',
    name: 'Orgânico',
    sampleItem: 'Casca de Cupuaçu',
    binColorName: 'Marrom',
    hex: '#6B4226',
    accessibleTextHex: '#FFFFFF',
    patternClass: 'pattern-waves',
    patternLabel: 'Hachura Cruzada',
    colorAddLabel: 'ColorADD Marrom (Composto)',
    disposalTip: 'Separe de embalagens plásticas para destinação à compostagem e redução de metano.',
    recommendedPev: 'Núcleo de Compostagem Comunitária',
    pevAddress: 'Zona Centro-Sul · Manaus, AM',
    distanceKm: '2,9 km',
    estimatedTime: '8 min',
    confidence: '85%',
    audioFreqHz: 330,
    vibrationPattern: '2 pulsos graves (200 ms)',
  },
  {
    id: 'eletronico',
    name: 'Eletroeletrônicos',
    sampleItem: 'Smartphone Antigo / Cabos',
    binColorName: 'Laranja',
    hex: '#C44D00',
    accessibleTextHex: '#FFFFFF',
    patternClass: 'pattern-circuit',
    patternLabel: 'Circuito Integrado',
    colorAddLabel: 'ColorADD Laranja (Logística Reversa)',
    disposalTip: 'Nunca descarte no lixo comum; entregue em ponto habilitado para logística reversa.',
    recommendedPev: 'PEV Eletrônicos SEMULSP',
    pevAddress: 'Av. Brasil, 2971 · Compensa, Manaus',
    distanceKm: '4,2 km',
    estimatedTime: '11 min',
    confidence: '88%',
    audioFreqHz: 784,
    vibrationPattern: 'Pulso alternado (100-200-100 ms)',
  },
];

export interface PipelineStep {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  metric: string;
}

export const AI_PIPELINE_STEPS: PipelineStep[] = [
  {
    number: '01',
    title: 'Captura da imagem',
    subtitle: 'Câmera do dispositivo móvel',
    description:
      'O usuário fotografa o resíduo diretamente pelo aplicativo ou seleciona uma imagem da galeria, com alternativa manual garantida em caso de baixa luminosidade.',
    metric: 'Entrada instantânea',
  },
  {
    number: '02',
    title: 'Processamento on-device',
    subtitle: 'TensorFlow Lite local',
    description:
      'A imagem é processada integralmente no próprio smartphone sem envio a servidores externos, garantindo privacidade absoluta, baixa latência e operação offline.',
    metric: '~700 ms de inferência',
  },
  {
    number: '03',
    title: 'Classificação em 6 categorias',
    subtitle: 'Transfer learning com MobileNetV3',
    description:
      'Treinado com cerca de 8.000 imagens (TrashNet, Waste Classification e amostras locais de Manaus), o modelo identifica Plástico, Vidro, Metal, Papel, Orgânico e Eletroeletrônicos.',
    metric: '88% de acurácia · 2,5 s total',
  },
  {
    number: '04',
    title: 'Rota mais curta até o PEV',
    subtitle: 'Algoritmo de Dijkstra + PostGIS',
    description:
      'O motor de grafos pondera distância geográfica e compatibilidade do material para calcular o menor caminho até o Ponto de Entrega Voluntária mais próximo.',
    metric: '30 PEVs modelados em Manaus',
  },
];

export const SURVEY_STATS = [
  {
    value: 51.7,
    suffix: '%',
    label: 'Dificuldade com cores',
    detail:
      'Dos 87 respondentes, 51,7% (45 pessoas) relataram dificuldade moderada a extrema para identificar resíduos apenas pelas cores das lixeiras.',
  },
  {
    value: 90.8,
    suffix: '%',
    label: 'Aprovação de símbolos e texturas',
    detail:
      '90,8% (79 respondentes) afirmaram que símbolos ColorADD, padrões e texturas tornariam o descarte mais acessível em Manaus.',
  },
  {
    value: 83.9,
    suffix: '%',
    label: 'Utilidade percebida do aplicativo',
    detail:
      '83,9% (73 respondentes) avaliaram a solução de identificação por foto com indicação de rota como muito útil ou extremamente útil.',
  },
];

export const TECH_STACK = [
  {
    layer: 'Frontend Móvel',
    title: 'React Native & Expo',
    description:
      'Desenvolvido com TypeScript para acesso nativo à câmera, GPS e sensores, com gerenciamento de estado previsível e componentes compatíveis com leitores de tela.',
    specs: 'TypeScript · WCAG 2.1 AA · Tema de Alto Contraste',
  },
  {
    layer: 'Inteligência Artificial',
    title: 'MobileNetV3 & TensorFlow Lite',
    description:
      'Classificador obtido via transfer learning e quantizado para execução local, reduzindo o modelo de cerca de 20 MB para 5 MB sem perda expressiva de acurácia.',
    specs: '88% Acurácia · 700 ms Inferência · 100% On-Device',
  },
  {
    layer: 'Backend & Grafos',
    title: 'Node.js, Express & Dijkstra',
    description:
      'API REST estruturada em Node.js com cache em Redis e modelagem da rede de PEVs como grafo ponderado para cálculo de caminho mínimo em menos de 1 segundo.',
    specs: 'API REST · Algoritmo de Dijkstra · Cache Redis',
  },
  {
    layer: 'Banco Geoespacial',
    title: 'PostgreSQL & PostGIS',
    description:
      'Armazenamento transacional das coordenadas geográficas dos 30 PEVs de Manaus e execução de consultas espaciais por raio de proximidade e materiais aceitos.',
    specs: 'Consultas Espaciais · Raio de 5 km · Dados SEMULSP',
  },
  {
    layer: 'Processo de Engenharia',
    title: 'Metodologia Ágil Scrum',
    description:
      'Pesquisa aplicada quali-quantitativa conduzida em sprints iterativos, integrando prototipação no Figma, simuladores cromáticos e validação com usuários daltônicos.',
    specs: 'Sprints Iterativos · Modelagem UML · Validação Real',
  },
];

export interface ParticipantSuggestion {
  category: string;
  mentions: number;
  percent: string;
  quote: string;
  status: 'Implementado no protótipo' | 'Expansão futura';
}

export const PARTICIPANT_SUGGESTIONS: ParticipantSuggestion[] = [
  {
    category: 'Acessibilidade visual (símbolos, texturas e cores)',
    mentions: 32,
    percent: '36,8%',
    quote: '“Identificação por desenhos e sinais; escrita, textura, sinalizador.”',
    status: 'Implementado no protótipo',
  },
  {
    category: 'Aplicativo acessível com localização de pontos',
    mentions: 18,
    percent: '20,7%',
    quote: '“Aplicativo acessível que indique os pontos de descarte mais próximos.”',
    status: 'Implementado no protótipo',
  },
  {
    category: 'Educação ambiental e linguagem simples',
    mentions: 15,
    percent: '17,2%',
    quote: '“Educação Ambiental para todos, uma linguagem simples e prática.”',
    status: 'Implementado no protótipo',
  },
  {
    category: 'Acessibilidade sonora e auditiva',
    mentions: 14,
    percent: '16,1%',
    quote: '“Orientações em áudio e linguagem simples.”',
    status: 'Implementado no protótipo',
  },
  {
    category: 'Braille e acessibilidade tátil',
    mentions: 11,
    percent: '12,6%',
    quote: '“Identificação por cores, texto, símbolos e braile; coletores acessíveis.”',
    status: 'Expansão futura',
  },
  {
    category: 'Políticas públicas e infraestrutura urbana',
    mentions: 9,
    percent: '10,3%',
    quote: '“Políticas públicas de incentivo ao uso da coleta seletiva por todos.”',
    status: 'Expansão futura',
  },
  {
    category: 'Conscientização e inclusão social',
    mentions: 7,
    percent: '8,0%',
    quote: '“Isso ajudaria a cidade a se livrar de problemas como lixões em céu aberto.”',
    status: 'Implementado no protótipo',
  },
];

export const FUTURE_RECOMMENDATIONS = [
  {
    number: '01',
    title: 'Ampliação da rede de PEVs',
    description:
      'Expandir a base atual de 30 PEVs modelados em Manaus para incorporar novos ecopontos e cooperativas de catadores.',
  },
  {
    number: '02',
    title: 'Integração oficial com a SEMULSP',
    description:
      'Conectar o sistema diretamente aos serviços públicos municipais para atualização automática de pontos e avisos de coleta agendada.',
  },
  {
    number: '03',
    title: 'Testes de campo em escala ampliada',
    description:
      'Conduzir validações em situações reais de descarte com amostras maiores e mensuração clínica da condição visual dos participantes.',
  },
  {
    number: '04',
    title: 'Dataset local e Vision Transformers',
    description:
      'Ampliar o conjunto de imagens coletadas em Manaus (iluminação e oclusão variáveis) e avaliar arquiteturas modernas como Vision Transformers.',
  },
  {
    number: '05',
    title: 'Gamificação com Ecopontos e ranking',
    description:
      'Expandir o sistema de pontuação por Ecopontos já presente no protótipo com medalhas e rankings comunitários para estimular o engajamento contínuo.',
  },
  {
    number: '06',
    title: 'Extensão para outras deficiências',
    description:
      'Estender a acessibilidade universal além do daltonismo, incorporando suporte aprimorado a Braille, recursos táteis físicos e navegação auditiva completa.',
  },
  {
    number: '07',
    title: 'Estudos longitudinais de impacto',
    description:
      'Monitorar ao longo do tempo o efeito direto do aplicativo sobre a taxa de reciclagem e a mudança de hábitos dos cidadãos manauaras.',
  },
];

