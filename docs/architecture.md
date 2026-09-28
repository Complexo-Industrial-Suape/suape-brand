# Arquitetura do suape-brand

Documento de arquitetura técnica do kit de marca e design system da Coordenadoria de Inovação de Suape.

---

## 1. Visão geral e camadas

O kit foi construído em três camadas concêntricas para atender desde aplicações modernas em React até páginas estáticas em HTML ou scripts legados em PHP:

1. **Fontes Originais (`fontes-originais/`)**: Os arquivos SVG brutos exportados das pranchetas oficiais da marca. Nenhum código de produção lê essa pasta diretamente.
2. **Núcleo Compartilhado (`core/`)**: Estilos CSS puros, dados vetoriais extraídos em JSON/JS, motor de animação independente baseado em GSAP e sintetizador de áudio via Web Audio API. Não depende de nenhum framework de interface.
3. **Distribuições de Consumo (`react/` e `vanilla/`)**:
   - `react/`: Componentes tipados em TypeScript (`SuapeLogo`, `MarcaAnimada`, `SuapeSplash`, `SuapeBotao`, `SuapeEntrada`, etc.) que embrulham as classes do núcleo.
   - `vanilla/`: Módulo JavaScript para injeção direta no DOM via `<script type="module">`, voltado a páginas sem framework.

```
                    ┌──────────────────────────────┐
                    │       fontes-originais/      │
                    │   (pranchetas SVG brutas)    │
                    └──────────────┬───────────────┘
                                   │
                     scripts/gerar-assets.py
                                   │
                                   ▼
┌──────────────────────────────────────────────────────────────────┐
│                             core/                                │
│  ├── tokens.css (cores, fontes, espaçamento, raios)              │
│  ├── componentes.css (botões, cartões, inputs, cabeçalho)        │
│  ├── splash.css (tela de abertura, palcos)                       │
│  ├── logo-data.js (geometria vetorial canônica)                  │
│  ├── animacao.js (motor GSAP agnóstico)                          │
│  └── som.js (síntese sonora por oscilador Web Audio)             │
└──────────────────┬───────────────────────────────┬───────────────┘
                   │                               │
                   ▼                               ▼
       ┌───────────────────────┐       ┌───────────────────────┐
       │        react/         │       │       vanilla/        │
       │  Componentes React 18 │       │  suape-splash.js      │
       │  e 19 com TypeScript  │       │  (drop-in imperativo) │
       └───────────┬───────────┘       └───────────┬───────────┘
                   │                               │
                   └───────────────┬───────────────┘
                                   │
                                   ▼
┌──────────────────────────────────────────────────────────────────┐
│                      Sistemas Consumidores                       │
│  • SADEPE (Sistema de Acompanhamento de Desempenho Portuário)    │
│  • Suape Drive (Gestão e Compartilhamento de Arquivos)           │
│  • Prêmio Inova da Indústria (Portal de Inscrições e Avaliação)  │
└──────────────────────────────────────────────────────────────────┘
```

---

## 2. Diagrama C4 Component

O diagrama abaixo detalha a estrutura interna do repositório e as relações entre os componentes do kit:

```mermaid
graph TD
    subgraph AssetsOriginais["Fontes Originais & Compilação"]
        FO["fontes-originais/*.svg"]
        GEN["scripts/gerar-assets.py"]
        FO -->|Extrai paths e nós| GEN
    end

    subgraph Core["Camada Core (Agnóstica a Framework)"]
        LD["core/logo-data.js<br/>(Geometria das 20 peças)"]
        TOK["core/tokens.css<br/>(Variáveis CSS)"]
        FON["core/fontes.css<br/>(@font-face Matt)"]
        BAS["core/base.css<br/>(Reset e tipografia)"]
        CMP["core/componentes.css<br/>(Classes .suape-*)"]
        SPL["core/splash.css<br/>(Layout da splash)"]
        MOT["core/animacao.js<br/>(Linha do tempo GSAP)"]
        SOM["core/som.js<br/>(GerenciadorDeSom Web Audio)"]

        GEN -->|Gera vetores| LD
        GEN -->|Exporta SVGs| ASSETS["assets/logos/"]
    end

    subgraph ReactPack["Pacote React (react/)"]
        IDX["react/index.ts<br/>(Ponto de entrada único)"]
        SLOGO["SuapeLogo.tsx"]
        MANIM["MarcaAnimada.tsx"]
        SSPLASH["SuapeSplash.tsx<br/>EnvolverComSplash"]
        SUI["ui.tsx<br/>(Botão, Cartão, Entrada, Etiqueta)"]
        SLAY["layout.tsx<br/>(Cabeçalho, Rodapé)"]

        IDX --> SLOGO
        IDX --> MANIM
        IDX --> SSPLASH
        IDX --> SUI
        IDX --> SLAY

        SLOGO --> LD
        MANIM --> MOT
        MANIM --> SOM
        SSPLASH --> MANIM
        SUI --> CMP
        SLAY --> CMP
        SLAY --> SLOGO
    end

    subgraph VanillaPack["Pacote Vanilla (vanilla/)"]
        VSPLASH["vanilla/suape-splash.js"]
        VEX["vanilla/exemplo.html"]

        VSPLASH --> MOT
        VSPLASH --> SOM
        VEX --> VSPLASH
        VEX --> TOK
        VEX --> CMP
    end

    subgraph Consumidores["Aplicações Consumidoras"]
        SADEPE["SADEPE (Next.js / React 19)"]
        DRIVE["Suape Drive (React / Vite)"]
        INOVA["Prêmio Inova da Indústria (Web / HTML / PHP)"]

        SADEPE -->|Importa| IDX
        SADEPE -->|Importa| TOK
        DRIVE -->|Importa| IDX
        DRIVE -->|Importa| TOK
        INOVA -->|Consome| VSPLASH
        INOVA -->|Consome| CMP
    end
```

---

## 3. Decisões Arquiteturais Registradas (ADRs)

### ADR 01: GSAP como Peer Dependency
- **Contexto**: A animação oficial da marca exige controle de linha do tempo, easing físico (`bounce.out`), transformações de centro (`transformOrigin`) e suporte a múltiplos callbacks de quadro.
- **Decisão**: Usar GSAP v3, mas mantê-lo como `peerDependency` externa em vez de empacotar o código do GSAP dentro do `suape-brand`.
- **Consequência**: O projeto consumidor instala seu próprio `gsap`. Isso impede que duas instâncias do GSAP convivam no mesmo bundle e inflem o tempo de carregamento da aplicação cliente.

### ADR 02: Síntese de Áudio com Web Audio API
- **Contexto**: O projeto precisava de sons de impacto ao final da montagem da marca institucional.
- **Decisão**: Utilizar osciladores nativos (`AudioContext`, `createOscillator`, `createGain`) em `core/som.js` para sintetizar a queda mecânica e o acorde de Mi maior.
- **Consequência**: Nenhum arquivo `.mp3` ou `.wav` é trafegado pela rede. O download da splash screen é instantâneo. Em contrapartida, políticas de navegadores bloqueiam áudio automático antes de interação humana; logo, o som opera mudo por padrão (`som = false`).

### ADR 03: Distribuição por Git Submodule / Clone Direto
- **Contexto**: A Coordenadoria de Inovação opera sistemas em múltiplos ambientes sem um servidor privado de pacotes npm ativo.
- **Decisão**: Distribuir o kit via repositório Git canônico (`suape-brand`), permitindo consumo por `git clone` ignorado no `.gitignore` ou como submódulo versionado (`git submodule add`).
- **Consequência**: Atualizações são feitas por `git pull` explícito. Não há dependência de registries pagos ou tokens de acesso privados em pipelines de deploy.

### ADR 04: CSS Puro em Camada de Tokens Semânticos
- **Contexto**: Os projetos da casa utilizam tecnologias distintas (Vite + Tailwind, Next.js, HTML puro).
- **Decisão**: Todos os estilos visuais são declarados como variáveis CSS padrão (`:root`) e classes semânticas com namespace `suape-*` em arquivos `.css` normais.
- **Consequência**: Qualquer tecnologia consome os estilos sem necessidade de transpilação. Projetos que usam Tailwind podem mapear diretamente as variáveis CSS em seu `tailwind.config.js`.
