![Banner do EcoAcess Manaus — IA para acessibilidade no descarte de resíduos](public/ecoacess-banner.png)

# EcoAcess Manaus

Landing page do **EcoAcess Manaus**, um projeto acadêmico que propõe uma solução inclusiva para apoiar a identificação e o descarte correto de resíduos sólidos em Manaus (AM). A proposta combina inteligência artificial, acessibilidade universal e roteamento para pontos de entrega voluntária (PEVs).

> **Escopo deste repositório:** contém a landing page, construída com React e Vite. O aplicativo móvel descrito no site é apresentado como proposta do projeto; este repositório não contém os aplicativos iOS/Android nem implementa os serviços de classificação de resíduos ou navegação mencionados.

## Visão geral

A página apresenta a proposta do EcoAcess Manaus e inclui seções sobre descarte inteligente, acessibilidade, impacto ambiental e metodologia tecnológica. A interface oferece temas claro, escuro e alto contraste, demonstração interativa de categorias de resíduos e uma janela informativa de download.

A proposta do aplicativo apresentada na página contempla:

- Identificação de seis categorias de resíduos: plástico, vidro, metal, papel, orgânico e eletroeletrônicos.
- Uso de símbolos ColorADD e padrões/texturas para não depender exclusivamente da cor.
- Recomendações de descarte e indicação de PEVs em Manaus, com rotas descritas como calculadas por Dijkstra.
- Classificação no dispositivo com MobileNetV3 e TensorFlow Lite.

Os números e descrições de desempenho exibidos na página (por exemplo, acurácia, quantidade de imagens ou de PEVs) são conteúdo informativo da proposta e não devem ser interpretados como funcionalidades implementadas neste repositório.

## Tecnologias

- React 19 e TypeScript
- Vite 8
- Tailwind CSS 4
- Motion para animações
- Lucide React para ícones

## Requisitos

- Node.js compatível com Vite 8 (Node.js 20.19+ ou 22.12+)
- npm

## Executar localmente

1. Clone o repositório e entre na pasta:

   ```bash
   git clone https://github.com/jotamarks18faculdade/EcoAcess-Manaus---Landing-Page.git
   cd EcoAcess-Manaus---Landing-Page
   ```

2. Instale as dependências:

   ```bash
   npm install
   ```

3. Inicie o servidor de desenvolvimento:

   ```bash
   npm run dev
   ```

4. Abra no navegador o endereço informado pelo Vite (a configuração deste projeto usa a porta `3000`, normalmente `http://localhost:3000`).

## Scripts disponíveis

| Comando | Descrição |
| --- | --- |
| `npm run dev` | Inicia o servidor local de desenvolvimento na porta 3000. |
| `npm run build` | Gera a versão de produção na pasta `dist/`. |
| `npm run preview` | Serve localmente a versão compilada para pré-visualização. |
| `npm run lint` | Verifica os tipos TypeScript com `tsc --noEmit`. |
| `npm run clean` | Remove `dist/` e `server.js`. |

Para validar e compilar o projeto:

```bash
npm run lint
npm run build
```

## Estrutura do projeto

```text
.
├── index.html             # Documento HTML e metadados da página
├── public/                # Arquivos estáticos públicos
├── src/
│   ├── assets/             # Imagens utilizadas pela interface
│   ├── components/         # Seções e componentes da landing page
│   ├── data/               # Dados de demonstração apresentados na interface
│   ├── App.tsx              # Composição principal da página e estado do tema
│   ├── index.css            # Estilos globais
│   └── main.tsx             # Inicialização da aplicação React
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Acessibilidade e interação

A interface inclui navegação por âncoras, link para pular ao conteúdo principal, controles com rótulos acessíveis e suporte a preferência de movimento reduzido. A seleção de tema é mantida no armazenamento local do navegador. A demonstração interativa ilustra as categorias e recomendações descritas pelo projeto.

## Contexto acadêmico

Projeto acadêmico vinculado ao curso de Bacharelado em Ciência da Computação do **Centro Universitário CEUNI – FAMETRO**, em Manaus – AM.

## Licença

Os arquivos-fonte da aplicação indicam a licença **Apache-2.0**. Consulte os cabeçalhos e materiais do repositório para confirmar os termos aplicáveis a cada recurso ou ativo de terceiros.
