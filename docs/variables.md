# Variáveis e Tokens de Design

Catálogo de design tokens, propriedades CSS e configurações visuais do kit `suape-brand`.

---

## 1. Tokens de Cores

Declarados em `core/tokens.css`. Use sempre as variáveis semânticas para permitir alternância de tema sem quebras visuais.

### Cores Institucionais

| Token | Valor Padrão (Claro) | Valor no Tema Escuro | Finalidade |
| :--- | :--- | :--- | :--- |
| `--suape-azul` | `#3257a4` | `#6f92d6` | Cor primária institucional, botões principais, links |
| `--suape-amarelo` | `#fab400` | `#fab400` | Acento visual, sol central da marca, destaques pontuais |
| `--suape-azul-escuro` | `#274485` | `#5a7dc4` | Hover de botões primários |
| `--suape-azul-claro` | `#4a72c4` | `#82a4e2` | Destaques sobre azul |
| `--suape-amarelo-escuro` | `#e0a200` | `#e0a200` | Hover de elementos de destaque amarelo |
| `--suape-amarelo-claro` | `#ffc733` | `#ffc733` | Bordas e realces claros |
| `--suape-azul-50` | `#eef2fa` | `#232b3d` | Fundos de cartões alternativos e cabeçalhos |
| `--suape-azul-100` | `#d8e1f3` | `#2c3750` | Bordas sutis em componentes primários |
| `--suape-azul-200` | `#b0c2e6` | `#3b4a6b` | Divisores e estados desabilitados |
| `--suape-azul-900` | `#1c3160` | `#0f172a` | Textos de alto contraste institucional |

### Superfícies e Neutros

| Token | Valor Padrão (Claro) | Valor no Tema Escuro | Finalidade |
| :--- | :--- | :--- | :--- |
| `--suape-fundo` | `#f4f5f7` (`--suape-offwhite`) | `#18181b` (`--suape-cinza-900`) | Fundo principal da página |
| `--suape-superficie` | `#ffffff` | `#212127` | Fundo de cartões, modais e formulários |
| `--suape-superficie-alt`| `#eef2fa` | `#2b2b33` | Faixas secundárias e cabeçalhos de tabela |
| `--suape-borda` | `#d3d5dc` (`--suape-cinza-200`) | `#3a3a44` | Divisórias e bordas de inputs |
| `--suape-borda-forte` | `#9296a3` (`--suape-cinza-400`) | `#52525e` | Bordas em foco e botões de contorno |
| `--suape-texto` | `#0f172a` | `#f4f4f5` | Texto corrido e títulos |
| `--suape-texto-suave` | `#64748b` (`--suape-cinza-600`) | `#a1a1aa` | Dicas de campo, legendas e metadados |
| `--suape-texto-invertido`| `#ffffff` | `#18181b` | Texto em superfícies azuis ou escuras |

### Cores Semânticas de Estado

| Token | Valor Hex | Finalidade |
| :--- | :--- | :--- |
| `--suape-sucesso` | `#16a34a` | Confirmações, status ativo, etiquetas de sucesso |
| `--suape-atencao` | `#d97706` | Alertas que exigem cuidado do operador |
| `--suape-erro` | `#dc2626` | Mensagens de erro em formulários e ações destrutivas |
| `--suape-info` | `#3257a4` | Avisos informativos institucionais |

---

## 2. Tipografia e Fontes

Configurado em `core/tokens.css` e `core/fontes.css`.

### Famílias Tipográficas

| Token | Definição de Família | Uso |
| :--- | :--- | :--- |
| `--suape-fonte` | `'Outfit', 'Inter', -apple-system, sans-serif` | Texto padrão da interface |
| `--suape-fonte-titulo` | `'Matt', 'Outfit', sans-serif` | Títulos e logotipos institucionais |
| `--suape-fonte-mono` | `'JetBrains Mono', Consolas, monospace` | Dados técnicos, números seriais e código |

### Pesos Válidos (Família Matt)

> **Aviso de licenciamento**: A família tipográfica Matt licenciada por SUAPE disponibiliza exclusivamente os pesos **300**, **400** e **700**. Os pesos intermediários 500 e 600 não existem fisicamente nos arquivos; declará-los fará o motor gráfico do navegador sintetizar traços deformados.

| Token | Peso Numérico | Constante no Kit |
| :--- | :--- | :--- |
| `--suape-peso-leve` | `300` | Leve / Light |
| `--suape-peso-normal` | `400` | Regular |
| `--suape-peso-medio` | `500` | Médio (mapeado para fontes do sistema) |
| `--suape-peso-forte` | `700` | Negrito / Bold |

### Escala de Tamanhos e Rastreio

- `--suape-texto-xs`: `0.75rem` (12px)
- `--suape-texto-sm`: `0.875rem` (14px)
- `--suape-texto-base`: `1rem` (16px)
- `--suape-texto-lg`: `1.125rem` (18px)
- `--suape-texto-xl`: `1.375rem` (22px)
- `--suape-texto-2xl`: `1.75rem` (28px)
- `--suape-texto-3xl`: `2.25rem` (36px)
- `--suape-texto-4xl`: `3rem` (48px)
- `--suape-rastreio-rotulo`: `0.14em` (caixa alta institucional em badges e subtítulos)
- `--suape-rastreio-titulo`: `0.02em`

---

## 3. Espaçamento, Raios e Sombras

### Escala de 4px

| Token | Valor em Rem | Valor em Pixels |
| :--- | :--- | :--- |
| `--suape-esp-1` | `0.25rem` | 4px |
| `--suape-esp-2` | `0.5rem` | 8px |
| `--suape-esp-3` | `0.75rem` | 12px |
| `--suape-esp-4` | `1rem` | 16px |
| `--suape-esp-5` | `1.5rem` | 24px |
| `--suape-esp-6` | `2rem` | 32px |
| `--suape-esp-7` | `3rem` | 48px |
| `--suape-esp-8` | `4rem` | 64px |

### Raios de Borda (`border-radius`)

- `--suape-raio-sm`: `4px` (tags, checkboxes)
- `--suape-raio`: `8px` (botões normais, campos de formulário)
- `--suape-raio-lg`: `14px` (cartões institucionais, caixas de diálogo)
- `--suape-raio-xl`: `20px` (painéis de destaque)
- `--suape-raio-total`: `9999px` (pílulas e avatares redondos)

### Camadas e Z-Index

- `--suape-z-cabecalho`: `100` (barra superior fixa)
- `--suape-z-modal`: `1000` (caixas de confirmação e gavetas laterais)
- `--suape-z-splash`: `99999` (tela de abertura em tela cheia)

---

## 4. Integração em Ferramentas Externas

### Tailwind CSS (`tailwind.config.js`)

Mapeie as variáveis CSS para herdar o tema claro/escuro sem duplicar hexadecimais:

```js
export default {
  theme: {
    extend: {
      colors: {
        suape: {
          azul: 'var(--suape-azul)',
          amarelo: 'var(--suape-amarelo)',
          fundo: 'var(--suape-fundo)',
          superficie: 'var(--suape-superficie)',
          borda: 'var(--suape-borda)',
          texto: 'var(--suape-texto)',
        },
      },
      fontFamily: {
        sans: ['Outfit', 'Inter', 'sans-serif'],
        titulo: ['Matt', 'Outfit', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      borderRadius: {
        suape: 'var(--suape-raio)',
      },
    },
  },
};
```

### shadcn/ui (`globals.css`)

```css
@import './suape-brand/core/tokens.css';

:root {
  --background: 216 20% 96%;
  --foreground: 222 47% 11%;
  --primary: 220 53% 42%;        /* #3257a4 */
  --primary-foreground: 0 0% 100%;
  --ring: 220 53% 42%;
}
```
