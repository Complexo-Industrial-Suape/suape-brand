# suape-brand — Kit de Marca e Design System de Suape

Identidade visual oficial e biblioteca de componentes do Complexo Industrial Portuário de Suape (CCOM / CTIC / CIN), disponibilizada para sistemas institucionais e aplicações desenvolvidas por empresas terceirizadas e parceiras.

---

## 1. O que este kit entrega

O `suape-brand` centraliza a fonte canônica da marca SUAPE para evitar distorções vetoriais, divergências de paleta e telas de abertura fora do padrão:

- **Geometria vetorial oficial** (`assets/logos/` e `core/logo-data.js`), extraída diretamente das pranchetas da marca.
- **Tokens de design em CSS puro** (`core/tokens.css`, `core/fontes.css`), com paleta institucional, espaçamentos, raios e tipografia **Matt**.
- **Splash screen oficial** (`SuapeSplash` / `suape-splash.js`), exclusiva para sistemas internos desenvolvidos por Suape (CTIC / CIN), com animação calibrada (~2,9s), suporte a `prefers-reduced-motion` e controle por sessão (`sessionStorage`).
- **Componentes de interface** para React 18/19 (`react/`) e CSS/JS puro (`core/`, `vanilla/`).

---

## 2. Arquitetura em camadas

```mermaid
flowchart TD
    subgraph DesignSystem["suape-brand (Kit Oficial)"]
        Core["Camada Core<br/>(tokens.css, fontes.css, logo-data.js, animacao.js, som.js)"]
        ReactPkg["Camada React 18/19<br/>(SuapeSplash, SuapeLogo, layout, ui)"]
        VanillaPkg["Camada Vanilla<br/>(suape-splash.js, componentes.css)"]
    end

    subgraph Consumidores["Sistemas Consumidores (Suape e Terceirizadas)"]
        NextApp["Aplicações Next.js / React"]
        ViteApp["SPAs React / Vite"]
        WebApp["Portais HTML / PHP / Python / Rails"]
    end

    Core -->|Tokens CSS e Vetores| NextApp
    ReactPkg -->|Componentes e Splash| NextApp
    Core -->|Tokens CSS e Vetores| ViteApp
    ReactPkg -->|Componentes e Splash| ViteApp
    Core -->|CSS Puro| WebApp
    VanillaPkg -->|suape-splash.js| WebApp
```

---

## 3. Como adotar no seu sistema

> **Regra de integração (Cartilha CTIC/Suape):** **não use `git submodule`** e **não versione o clone completo do `suape-brand` dentro do seu projeto**. Submódulos falham em pipelines de build sem credenciais extras e inflam o repositório consumidor.

### Opção 1 — Instalação via pacote da GitHub Release (React / TypeScript / Vite / Next.js)

Instale o pacote `.tgz` pré-compilado publicado em [Releases](https://github.com/Complexo-Industrial-Suape/suape-brand/releases) (substitua `v1.0.0` e `1.0.0` pela versão desejada):

```bash
# Para empresas terceirizadas (sem splash screen e sem gsap)
npm install https://github.com/Complexo-Industrial-Suape/suape-brand/releases/download/v1.0.0/suape-marca-1.0.0.tgz

# Para sistemas internos desenvolvidos por Suape (com splash screen animada)
npm install https://github.com/Complexo-Industrial-Suape/suape-brand/releases/download/v1.0.0/suape-marca-1.0.0.tgz gsap
```

Importe os estilos base uma única vez na raiz (`main.tsx` ou `layout.tsx`).

**Uso por empresas terceirizadas** (logos, layout e tokens — sem splash screen):

```tsx
import '@suape/marca/css/tokens';
import '@suape/marca/css/fontes';
import '@suape/marca/css/base'; // opcional se já houver reset
import { SuapeLogo } from '@suape/marca/logo';
import { SuapeCabecalho, SuapeRodape } from '@suape/marca/layout';
import { SuapeBotao, SuapeCartao } from '@suape/marca/ui';
```

**Uso em sistemas internos de Suape** (com splash screen):

```tsx
import { EnvolverComSplash } from '@suape/marca';

export function App() {
  return (
    <EnvolverComSplash umaVezPorSessao>
      <MinhaAplicacao />
    </EnvolverComSplash>
  );
}
```

### Opção 2 — Cópia estática dos arquivos necessários

Se preferir não usar gerenciador de pacotes:

1. Clone este repositório localmente para consulta (e adicione `suape-brand/` ao `.gitignore` caso o clone fique na raiz do projeto):
   ```bash
   git clone https://github.com/Complexo-Industrial-Suape/suape-brand.git
   ```
2. Copie para o seu projeto apenas os arquivos que a interface consome (`assets/logos/`, `assets/fontes/`, `core/*.css`, `core/*.js` e os componentes de `react/` ou `vanilla/`).
3. Instale a dependência de animação (`npm install gsap`) e importe os módulos localmente.

> **Next.js (App Router):** os componentes usam hooks de cliente (`useState`, `useEffect`, `useRef`). Crie um wrapper com `'use client'` apenas para a splash e mantenha o restante do layout como Server Component.

### Integração sem framework (HTML, PHP, Django, Rails)

```html
<link rel="stylesheet" href="/brand/core/tokens.css">
<link rel="stylesheet" href="/brand/core/fontes.css">
<link rel="stylesheet" href="/brand/core/componentes.css">
<link rel="stylesheet" href="/brand/core/splash.css">

<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"></script>
<script type="module">
  import { exibirSplash } from '/brand/vanilla/suape-splash.js';
  exibirSplash({ umaVezPorSessao: true });
</script>
```

---

## 4. Regras obrigatórias de identidade visual

Todo sistema entregue a Suape passa por conferência técnica. Antes de publicar, valide estes pontos (detalhes completos em [`GUIA-DE-MARCA.md`](GUIA-DE-MARCA.md)):

1. **Splash screen (somente sistemas internos Suape):** sistemas desenvolvidos por terceirizadas **não** devem exibir splash screen. Nos sistemas internos da CTIC/CIN, exiba `<EnvolverComSplash umaVezPorSessao />` sobre `#FFFFFF`, uma única vez por sessão (`sessionStorage`).
2. **Fundo claro vs. fundo azul/escuro:** sobre fundo claro use a logo colorida; sobre `--suape-azul` (`#3257A4`) ou fundos escuros use obrigatoriamente a variante monocromática branca (`monocromatica={true}`).
3. **Contraste do amarelo (`#FAB400`):** nunca aplique texto branco sobre `#FAB400` (contraste `1.9:1`, reprovado em WCAG). Use texto escuro (`#1f1400` ou `#000000`) e restrinja o amarelo a acentos pontuais.
4. **Tipografia Matt:** utilize exclusivamente os pesos **400 (Regular)** e **700 (Bold)**. Nunca declare `font-weight: 500` ou `600`, pois a família não possui esses pesos e o navegador sintetiza glifos distorcidos.
5. **Vetores intocados:** nunca copie coordenadas `<path d="...">` à mão, nunca redigite "SUAPE" com fonte comum e nunca deforme a proporção da marca (`preserveAspectRatio="xMidYMid meet"`).

---

## 5. Tokens CSS principais

| Token | Valor Padrão | Aplicação |
| :--- | :--- | :--- |
| `--suape-azul` | `#3257a4` | Cor dominante da marca, ações primárias e links |
| `--suape-amarelo` | `#fab400` | Sol central da marca e acentos pontuais (exige texto escuro) |
| `--suape-fundo` | `#f4f5f7` | Fundo base das aplicações (alterna com `[data-tema="escuro"]`) |
| `--suape-superficie` | `#ffffff` | Superfície de cartões, formulários e painéis |
| `--suape-borda` | `#d3d5dc` | Contornos de campos e divisórias |
| `--suape-texto` | `#0f172a` | Texto principal |
| `--suape-fonte` | `'Matt', 'Outfit', 'Inter', ...` | Pilha tipográfica padrão |
| `--suape-z-splash` | `99999` | Camada superior da tela de abertura |

Consulte a lista completa em [`docs/variables.md`](docs/variables.md).

---

## 6. Validação local e demonstração

Pré-requisitos: Node.js 18+ (e Python 3 caso precise regenerar os SVGs a partir de `fontes-originais/`).

```bash
# 1. Instalar dependências de desenvolvimento
npm install

# 2. Executar todos os testes (animação, vanilla e componentes React)
npm run testar

# 3. Verificar tipagem TypeScript (strict: true)
npm run typecheck

# 4. Servir a demonstração visual no navegador
npx serve .
```

Acesse `http://localhost:3000/vanilla/exemplo.html` para testar os formatos horizontal e quadrado, os estilos de animação e os componentes em tema claro e escuro.

---

## 7. Documentação complementar

- [`GUIA-DE-MARCA.md`](GUIA-DE-MARCA.md): Regras visuais, área de respiro, tamanhos mínimos e proibições.
- [`INSTRUCOES.md`](INSTRUCOES.md): Guia de integração passo a passo (React, Next.js, Tailwind, shadcn/ui, MUI e HTML puro).
- [`docs/architecture.md`](docs/architecture.md): Camadas do kit, diagrama C4 Component e decisões arquiteturais (ADRs).
- [`docs/variables.md`](docs/variables.md): Catálogo completo de tokens CSS.
- [`docs/flows.md`](docs/flows.md): Linha do tempo da animação GSAP e síntese de áudio.
- [`docs/tests.md`](docs/tests.md): Detalhes dos scripts de teste em `scripts/`.
- [`docs/audit-gap-matrix.md`](docs/audit-gap-matrix.md): Matriz de compatibilidade e pontos de atenção conhecidos.

---

## 8. Licença, segurança e contribuições

- **Licença de uso ([`LICENSE`](LICENSE)):** O código e os componentes podem ser integrados gratuitamente em sistemas desenvolvidos para o Complexo Industrial Portuário de Suape. Os logotipos e a família tipográfica **Matt** são propriedade institucional de Suape e seu uso fora de sistemas oficiais ou contratados é vedado.
- **Segurança ([`SECURITY.md`](SECURITY.md)):** Não abra issues públicas para falhas de segurança; reporte pelos canais oficiais da CTIC/CIN ou via *GitHub Security Advisories*.
- **Contribuições ([`CONTRIBUTING.md`](CONTRIBUTING.md)):** Pull requests devem passar por `npm run testar` e `npm run typecheck`, com commits assinados via SSH.
