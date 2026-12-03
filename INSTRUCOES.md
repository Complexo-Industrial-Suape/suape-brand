# Instruções de integração — Kit de Marca SUAPE

Documento de referência para quem vai aplicar este kit num projeto, seja pessoa
ou agente de IA. Se você é um agente e recebeu esta pasta junto de um pedido do
tipo *"aplique a identidade visual de SUAPE neste projeto"*, comece aqui.

---

## Princípio que governa tudo

**Não reescreva a marca. Importe-a.**

Este kit já contém a geometria vetorial correta, os tempos de animação
homologados e os tokens oficiais. Copiar paths de SVG à mão para dentro do
código do projeto é como esse kit nasceu errado da primeira vez — uma vírgula
perdida num path de Bézier deforma a marca de um jeito que ninguém percebe até
alguém imprimir.

Se precisar da geometria, importe de `core/logo-data.js`. Se precisar da
animação, chame `core/animacao.js`. Nunca transcreva.

---

## Diagnóstico antes de integrar

Responda três perguntas sobre o projeto de destino:

1. **É React?** Se sim, use `react/`. Se não, use `vanilla/`.
2. **Tem bundler?** (Vite, webpack, Next.) Se sim, os imports de CSS nos
   componentes funcionam direto. Se não, carregue os CSS por `<link>`.
3. **Já tem design system?** (Tailwind, shadcn, MUI.) Se sim, veja a seção
   *Convivência* mais abaixo — provavelmente você quer só os tokens.

---

## Integração em React / Vite / Next

### 1. Copiar e instalar

```bash
cd seu-projeto
git clone https://github.com/Complexo-Industrial-Suape/suape-brand.git
echo "suape-brand/" >> .gitignore
npm install gsap
```

O clone cria a pasta `suape-brand/` dentro do projeto — é por isso que todos os
caminhos deste documento começam com `./suape-brand/`. Para atualizar depois:
`cd suape-brand && git pull`.

### 2. Carregar os estilos, uma vez, na raiz

```tsx
// main.tsx ou layout.tsx
import './suape-brand/core/tokens.css';
import './suape-brand/core/fontes.css';
import './suape-brand/core/base.css';   // opcional: pule se já tem reset
```

### 3. Tela de abertura *(exclusiva para sistemas internos desenvolvidos por Suape)*

> **Empresas terceirizadas:** não incluam a tela de abertura nos sistemas entregues a Suape (e não é necessário instalar `gsap`). Importem apenas os tokens CSS, `SuapeLogo`, `SuapeCabecalho`, `SuapeRodape` e os componentes de `ui.tsx`.

```tsx
import { EnvolverComSplash } from './suape-brand/react';

export default function App() {
  return (
    <EnvolverComSplash umaVezPorSessao>
      <SuasRotas />
    </EnvolverComSplash>
  );
}
```

Ou, se você já controla um estado de carregamento:

```tsx
const [carregando, setCarregando] = useState(true);

return (
  <>
    {carregando && <SuapeSplash aoFinalizar={() => setCarregando(false)} />}
    <Painel />
  </>
);
```

### 4. Aplicar a marca na interface

```tsx
import { SuapeCabecalho, SuapeRodape, SuapeBotao, SuapeCartao } from './suape-brand/react';

<SuapeCabecalho
  titulo="Nome do Sistema"
  itens={[
    { rotulo: 'Início', href: '/', atual: true },
    { rotulo: 'Relatórios', href: '/relatorios' },
  ]}
/>
```

### Next.js — App Router

Os componentes usam `useState`, `useRef` e `useEffect`. Marque o arquivo que os
consome com `'use client'`:

```tsx
'use client';
import { EnvolverComSplash } from '@/suape-brand/react';
```

Alternativa melhor: envolva só a splash num componente cliente e mantenha o
resto do layout como Server Component.

---

## Integração sem framework (HTML, PHP, Django, Rails)

```html
<head>
  <link rel="stylesheet" href="/suape-brand/core/tokens.css">
  <link rel="stylesheet" href="/suape-brand/core/fontes.css">
  <link rel="stylesheet" href="/suape-brand/core/base.css">
  <link rel="stylesheet" href="/suape-brand/core/componentes.css">
  <link rel="stylesheet" href="/suape-brand/core/splash.css">
  <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"></script>
</head>
<body>
  <script type="module">
    import { exibirSplash } from '/suape-brand/vanilla/suape-splash.js';
    exibirSplash({ umaVezPorSessao: true });
  </script>
</body>
```

Os componentes são classes CSS — use direto:

```html
<button class="suape-btn suape-btn--primario">Enviar</button>
<span class="suape-etiqueta suape-etiqueta--sucesso">Aprovado</span>
```

**Atenção:** módulos ES exigem servidor HTTP. Abrir o arquivo por `file://` faz
o navegador bloquear o import por CORS.

---

## Convivência com design system existente

### Tailwind

Exponha os tokens como cores do Tailwind, em vez de duplicar valores:

```js
// tailwind.config.js
export default {
  theme: {
    extend: {
      colors: {
        suape: {
          azul: 'var(--suape-azul)',
          amarelo: 'var(--suape-amarelo)',
        },
      },
      fontFamily: { sans: ['Matt', 'Outfit', 'sans-serif'] },
    },
  },
};
```

Assim `bg-suape-azul` e os tokens ficam sempre em sincronia, e o tema escuro
funciona de graça.

### shadcn/ui

O shadcn define suas cores como variáveis HSL em `:root`. Aponte as dele para as
nossas:

```css
@import './suape-brand/core/tokens.css';

:root {
  --primary: 220 53% 42%;        /* #3257A4 em HSL */
  --primary-foreground: 0 0% 100%;
  --ring: 220 53% 42%;
}
```

Nesse cenário use do kit apenas `tokens.css`, `fontes.css`, `SuapeLogo` e
`SuapeSplash`. Os componentes de `ui.tsx` seriam redundantes com os do shadcn —
ter dois botões diferentes no mesmo projeto é pior que ter um só, mesmo que o
outro seja "mais da marca".

### MUI

```ts
createTheme({
  palette: {
    primary: { main: '#3257A4' },
    secondary: { main: '#FAB400' },
  },
  typography: { fontFamily: 'Matt, Outfit, sans-serif' },
});
```

---

## Referência da API

### `SuapeSplash` / `exibirSplash`

| Opção | Tipo | Padrão | Descrição |
| :--- | :--- | :--- | :--- |
| `formato` | `'horizontal' \| 'quadrado'` | `'horizontal'` | Formato da marca |
| `estilo` | `'caindo' \| 'convergencia'` | `'caindo'` | Estilo da montagem |
| `tema` | `'branco' \| 'offwhite' \| 'escuro' \| 'transparente'` | `'branco'` | Fundo |
| `velocidade` | `number` | `1` | Multiplicador de tempo |
| `som` | `boolean` | `false` | Impactos sintetizados |
| `legenda` | `boolean` | `true` | Exibe a assinatura institucional |
| `permitirPular` | `boolean` | `false` | Botão discreto de pular |
| `umaVezPorSessao` | `boolean` | `false` | Usa `sessionStorage` |
| `duracaoSaida` | `number` | `600` | Fade de saída, em ms |
| `aoFinalizar` | `() => void` | — | Chamado ao sair da tela |

### `MarcaAnimada`

Mesmas opções, mais: `reproduzirAutomaticamente`, `repetir`, `controles`, e um
`ref` com `reproduzir()`, `pausar()`, `reiniciar()`, `linhaDoTempo()`.

Use quando quiser a marca animada **dentro** de um layout, não em tela cheia.

### `SuapeLogo`

| Prop | Tipo | Padrão |
| :--- | :--- | :--- |
| `formato` | `'horizontal' \| 'quadrado'` | `'horizontal'` |
| `altura` | `string \| number` | `'40px'` |
| `monocromatica` | `boolean` | `false` |
| `alt` | `string` | rótulo institucional adequado |

### Núcleo, para casos fora do previsto

```js
import { montarSVG, criarTimeline, TEMPOS } from './suape-brand/core/animacao.js';

const svg = montarSVG('horizontal');           // string SVG com ids nas peças
const tl = criarTimeline(gsap, { raiz, ... }); // timeline GSAP crua
```

`criarTimeline` recebe o GSAP por parâmetro de propósito: o kit não embute o
GSAP para não duplicá-lo no bundle do projeto.

---

## Armadilhas conhecidas

**A marca aparece cortada durante a queda.**
O SVG precisa de `overflow: visible` — as peças começam muito além do viewBox.
Já está em `splash.css`; se você escreveu CSS próprio, replique.

**O som não toca.**
Esperado. Navegadores bloqueiam áudio antes de qualquer interação do usuário.
Só funciona se houver clique ou toque antes da abertura.

**A splash aparece atrás de um modal.**
Ajuste `--suape-z-splash` (padrão 99999) ou o z-index do seu modal.

**A animação roda duas vezes no React.**
O StrictMode monta duas vezes em desenvolvimento. Não acontece em produção. O
componente já limpa a timeline no unmount.

**A fonte não carrega.**
Os caminhos em `fontes.css` são relativos ao arquivo CSS. Se seu bundler move os
CSS sem reescrever URLs, ajuste os caminhos ou copie as fontes para a pasta
pública.

**A logo fica esticada.**
Defina só a altura e deixe a largura em `auto`. Nunca fixe as duas.

---

## Se você é um agente de IA

Ao aplicar este kit:

1. **Leia `GUIA-DE-MARCA.md` antes de escrever CSS.** Ele tem as regras que não
   dá para inferir do código: área de respiro, tamanho mínimo, contraste do
   amarelo, o que nunca fazer.
2. **Não invente valores de cor, espaçamento ou tempo.** Tudo está nos tokens e
   em `TEMPOS`. Valor hardcoded no projeto é dívida que ninguém vai encontrar
   depois.
3. **Não copie paths de SVG.** Importe de `core/logo-data.js`.
4. **Não altere os tempos da animação.** Eles são a assinatura institucional.
5. **Ao adaptar para um design system existente**, prefira mapear os tokens do
   kit para os do projeto a introduzir um segundo conjunto de componentes.
6. **Rode os testes** em `scripts/` se você mexeu no núcleo.

Se algo no projeto de destino conflitar com o kit — nomes de classe colidindo,
reset de CSS agressivo, tema já definido — **relate o conflito** em vez de
resolver silenciosamente duplicando estilos.
