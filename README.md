# Kit de Marca SUAPE

Identidade visual da Coordenadoria de Inovação de Suape, empacotada para uso em
qualquer projeto interno — React, Vite, Next, HTML estático, PHP.

Entrega três coisas: a **tela de abertura animada**, os **tokens de design** e
os **componentes de interface** com a marca aplicada.

---

## Como adotar

Clone o kit dentro do seu projeto e adicione ao `.gitignore`. Nada de copiar e
colar: quando o kit for atualizado, um `git pull` traz a versão nova.

```bash
cd seu-projeto
git clone https://github.com/Complexo-Industrial-Suape/suape-brand.git
echo "suape-brand/" >> .gitignore
```

```
seu-projeto/
├── src/
├── .gitignore          ← com suape-brand/ dentro
└── suape-brand/        ← o clone
```

Para atualizar depois:

```bash
cd suape-brand && git pull
```

A única dependência externa é o GSAP, e só se você for usar a animação.

> **Por que ignorar no Git em vez de commitar?** Uma cópia commitada vira um
> retrato congelado que ninguém lembra de atualizar — foi assim que três
> versões divergentes deste kit passaram a existir ao mesmo tempo, uma delas
> com os vetores da marca corrompidos. Mantendo como clone, existe uma origem
> só e a atualização é explícita.

### Se preferir prender a uma versão

Para que o kit só mude quando você decidir, use um submódulo — ele registra o
commit exato no seu repositório:

```bash
git submodule add https://github.com/Complexo-Industrial-Suape/suape-brand.git
git submodule update --remote suape-brand   # quando quiser atualizar
```

Quem clonar seu projeto precisa de `git clone --recurse-submodules`.

---

## Início rápido

### React / Vite / Next

```bash
npm install gsap
```

```tsx
import { EnvolverComSplash } from './suape-brand/react';
import './suape-brand/core/tokens.css';
import './suape-brand/core/fontes.css';
import './suape-brand/core/base.css';

export default function App() {
  return (
    <EnvolverComSplash umaVezPorSessao>
      <SuasRotas />
    </EnvolverComSplash>
  );
}
```

### HTML, PHP, Django, Rails

```html
<link rel="stylesheet" href="/suape-brand/core/tokens.css">
<link rel="stylesheet" href="/suape-brand/core/fontes.css">
<link rel="stylesheet" href="/suape-brand/core/base.css">
<link rel="stylesheet" href="/suape-brand/core/componentes.css">
<link rel="stylesheet" href="/suape-brand/core/splash.css">

<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"></script>
<script type="module">
  import { exibirSplash } from '/suape-brand/vanilla/suape-splash.js';
  exibirSplash({ umaVezPorSessao: true });
</script>
```

### Só os tokens, sem animação

Se você quer apenas as cores e a tipografia certas:

```css
@import './suape-brand/core/tokens.css';
@import './suape-brand/core/fontes.css';
```

E use as variáveis: `var(--suape-azul)`, `var(--suape-fonte)`, `var(--suape-esp-4)`.

---

## O que tem dentro

```text
suape-brand/
├── README.md              Este arquivo
├── INSTRUCOES.md          Especificação técnica — para agentes de IA e devs
├── GUIA-DE-MARCA.md       Regras de aplicação da identidade visual
│
├── fontes-originais/      Pranchetas oficiais — origem de toda a geometria
│
├── core/                  Camada compartilhada, sem framework
│   ├── tokens.css         Cores, tipografia, espaçamento, raios, sombras
│   ├── fontes.css         @font-face da Matt
│   ├── base.css           Reset + tipografia nos elementos nativos
│   ├── componentes.css    Botão, cartão, campo, etiqueta, cabeçalho, rodapé
│   ├── splash.css         Tela de abertura e palco da animação
│   ├── logo-data.js       Geometria vetorial da marca (gerado)
│   ├── animacao.js        Motor da animação — GSAP, sem framework
│   └── som.js             Síntese de impacto via Web Audio API
│
├── react/                 Componentes React (invólucros sobre core/)
│   ├── index.ts           Ponto de entrada — importe daqui
│   ├── SuapeLogo.tsx      Logo estática
│   ├── MarcaAnimada.tsx   Montagem animada da marca
│   ├── SuapeSplash.tsx    Tela de abertura + EnvolverComSplash
│   ├── ui.tsx             Botão, cartão, campos, etiqueta
│   └── layout.tsx         Cabeçalho e rodapé institucionais
│
├── vanilla/               Para projetos sem framework
│   ├── suape-splash.js    Splash drop-in, uma função
│   └── exemplo.html       Demonstração de tudo — abra no navegador
│
├── assets/
│   ├── logos/             SVGs da marca + as 20 peças individuais
│   ├── fontes/            Família Matt (licenciada por SUAPE)
│   └── manual/            Onde obter o manual oficial (PDF não versionado)
│
└── scripts/               Geração de assets e testes
```

---

## Formatos e estilos

A marca tem **dois formatos** e a animação **dois estilos** — combináveis:

| | `caindo` | `convergencia` |
| :--- | :--- | :--- |
| **`horizontal`** | Padrão institucional | Abertura mais sóbria |
| **`quadrado`** (CIN) | Telas estreitas, mobile | Telas estreitas, sóbria |

```tsx
<SuapeSplash formato="quadrado" estilo="convergencia" />
```

---

## Componentes

```tsx
import {
  SuapeLogo, SuapeSplash, MarcaAnimada, EnvolverComSplash,
  SuapeBotao, SuapeCartao, SuapeEntrada, SuapeEtiqueta,
  SuapeCabecalho, SuapeRodape,
} from './suape-brand/react';
```

Todos aceitam `className` e repassam os atributos nativos — dá para estender sem
bifurcar. A aparência mora inteira em `core/componentes.css`, então projetos em
HTML e PHP usam as mesmas classes e saem idênticos.

Veja `vanilla/exemplo.html` no navegador para uma amostra de tudo.

---

## Acessibilidade

Já tratado no kit:

- **Movimento reduzido** — quem tem `prefers-reduced-motion: reduce` vê a marca
  montada, sem a queda. Uma logo despencando é exatamente o tipo de movimento
  que causa desconforto vestibular.
- **Contraste** — o amarelo institucional só aparece com texto escuro; branco
  sobre `#FAB400` não passa em AA.
- **Formulários** — rótulo, ajuda e erro amarrados por `aria-describedby`, com
  ids gerados por `useId` (não colidem entre instâncias).
- **Som** — desligado por padrão. Navegadores bloqueiam áudio antes de qualquer
  interação; ativar sem gesto do usuário só gera aviso no console.

---

## Regenerar os assets

Os comandos abaixo rodam **dentro deste repositório**, não no projeto que o
consome.

Os SVGs, o `logo-data.js` e as peças individuais são todos gerados a partir de
`fontes-originais/`, para que nenhuma cópia manual introduza erro nos vetores:

```bash
python scripts/gerar-assets.py
```

O script falha alto se uma peça esperada não for encontrada na prancheta — o
que é melhor que gerar uma marca silenciosamente errada. Se você trocar um
arquivo de `fontes-originais/`, rode isso e commite o resultado.

## Testes

```bash
npm install                       # gsap, jsdom, react, esbuild

node scripts/testar-animacao.mjs  # 4 combinações formato × estilo
node scripts/testar-vanilla.mjs   # splash drop-in no DOM

npx esbuild scripts/testar-componentes.tsx --bundle --platform=node \
  --format=cjs --jsx=automatic --loader:.css=empty --outfile=.teste.cjs \
  && node .teste.cjs              # render e acessibilidade dos componentes
```

---

## Tipografia

A família **Matt** é licenciada por SUAPE e pode ser usada nos sistemas da
instituição, inclusive como webfont. Os nomes de arquivo trazem o sufixo
"Trial" herdado do pacote original recebido — ver
[`assets/fontes/LEIAME.md`](assets/fontes/LEIAME.md).

Pesos disponíveis: 300, 400 e 700. Não existem 500 e 600.
