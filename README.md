# suape-brand — Design System e Kit de Marca Institucional

Kit de identidade visual e biblioteca de componentes da Coordenadoria de Inovação de Suape. Centraliza os tokens gráficos, a tela de abertura animada, a síntese de áudio institucional e os componentes de interface compartilhados entre os sistemas internos da autoridade portuária.

---

## 1. O que é o sistema e qual problema resolve?

Antes deste kit, cada sistema da instituição implementava sua própria versão da marca SUAPE. Vetores copiados manualmente introduziam distorções em curvas de Bézier, paletas de cores divergiam entre aplicações e telas de carregamento variavam em tempo de animação e peso de arquivos.

O `suape-brand` resolve essa fragmentação através de uma única fonte canônica:
- Fornece a geometria vetorial exata extraída das pranchetas oficiais da marca.
- Disponibiliza tokens de cores, tipografia (família Matt), espaçamentos e raios via variáveis CSS puras.
- Entrega a tela de abertura oficial (`SuapeSplash`) com física de impacto calibrada e síntese sonora em tempo real sem arquivos pesados de áudio.
- Oferece componentes de interface acessíveis para React e classes utilitárias para projetos em HTML puro ou linguagens de backend (PHP, Python/Django).

---

## 2. Desenho Geral da Solução (C4 Context)

O diagrama abaixo apresenta o modelo de contexto do `suape-brand` e a forma como os sistemas da Coordenadoria de Inovação consomem seus módulos:

```mermaid
flowchart TD
    subgraph DesignSystem["suape-brand (Design System & Kit de Marca)"]
        Core["Camada Core<br/>(tokens.css, logo-data.js, animacao.js, som.js)"]
        ReactPkg["Camada React<br/>(SuapeSplash, SuapeLogo, Botão, Entrada, Cartão)"]
        VanillaPkg["Camada Vanilla<br/>(suape-splash.js, componentes.css)"]
    end

    subgraph Consumidores["Sistemas Consumidores Oficiais"]
        SADEPE["SADEPE<br/>(Sistema de Acompanhamento de Desempenho Portuário)<br/>Stack: Next.js / React 19"]
        DRIVE["Suape Drive<br/>(Gestão e Compartilhamento de Documentos)<br/>Stack: React / Vite"]
        INOVA["Prêmio Inova da Indústria<br/>(Portal de Inscrições e Avaliação)<br/>Stack: Web / HTML / PHP"]
    end

    Devs["Equipe de Desenvolvimento & Inovação"] -->|Mantém assets e código| DesignSystem

    Core -->|CSS Tokens e Vetores| SADEPE
    ReactPkg -->|Componentes e Splash| SADEPE

    Core -->|CSS Tokens e Layout| DRIVE
    ReactPkg -->|Componentes e Splash| DRIVE

    Core -->|tokens.css e componentes.css| INOVA
    VanillaPkg -->|suape-splash.js drop-in| INOVA
```

---

## 3. Quickstart e Execução Local (< 5 min)

### Pré-requisitos
- Node.js 18+ instalado.
- Python 3 instalado (apenas para recompilação de assets vetoriais).

### Passo a Passo de Instalação Manual

#### No Windows (PowerShell)
```powershell
# 1. Acessar o diretório do design system
cd suape-brand

# 2. Instalar dependências
npm install

# 3. Executar a suíte de validação completa
cmd.exe /c "npm run testar"

# 4. Servir demonstração no navegador
npx serve .
```

#### No macOS / Linux (Bash/Zsh)
```bash
# 1. Acessar o diretório do design system
cd suape-brand

# 2. Instalar dependências
npm install

# 3. Executar a suíte de validação completa
npm run testar

# 4. Servir demonstração no navegador
npx serve .
```

4. **Visualizar a demonstração no navegador**:
   Abra o arquivo `vanilla/exemplo.html` em qualquer navegador ou sirva localmente:
   ```bash
   npx serve .
   ```
   Acesse `http://localhost:3000/vanilla/exemplo.html` para testar os formatos horizontal e quadrado, os estilos de animação e os componentes de formulário.

---

## 4. Variáveis e Configurações

O kit é orientado a variáveis CSS nativas (`:root`), eliminando a necessidade de pré-processadores.

### Principais Variáveis CSS

| Token | Valor Padrão | Aplicação |
| :--- | :--- | :--- |
| `--suape-azul` | `#3257a4` | Estrutura principal da marca, botões de ação e links |
| `--suape-amarelo` | `#fab400` | Sol central da marca, acentos pontuais (nunca texto branco sobre amarelo) |
| `--suape-fundo` | `#f4f5f7` | Fundo base das aplicações (alterna no tema escuro) |
| `--suape-superficie` | `#ffffff` | Superfície de cartões, formulários e painéis |
| `--suape-borda` | `#d3d5dc` | Contornos de campos e divisórias |
| `--suape-texto` | `#0f172a` | Cor tipográfica principal para contraste legível |
| `--suape-fonte` | `'Outfit', 'Inter', sans-serif` | Pilha tipográfica para texto corrente |
| `--suape-fonte-titulo` | `'Matt', 'Outfit', sans-serif` | Tipografia institucional para títulos e logotipos |
| `--suape-z-splash` | `99999` | Camada superior absoluta da tela de abertura |

Para a listagem detalhada de todos os tokens de escala e raios, consulte [`docs/variables.md`](docs/variables.md).

### Integração em Projetos Consumidores

#### Em Projetos Next.js / Vite (React)
Instale o GSAP como dependência e importe os estilos na raiz (`layout.tsx` ou `main.tsx`):
```bash
npm install gsap
```

```tsx
import './suape-brand/core/tokens.css';
import './suape-brand/core/fontes.css';
import './suape-brand/core/base.css';
import { EnvolverComSplash } from './suape-brand/react';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        <EnvolverComSplash umaVezPorSessao>
          {children}
        </EnvolverComSplash>
      </body>
    </html>
  );
}
```

#### Em Projetos HTML / PHP / Legados
```html
<link rel="stylesheet" href="/suape-brand/core/tokens.css">
<link rel="stylesheet" href="/suape-brand/core/fontes.css">
<link rel="stylesheet" href="/suape-brand/core/componentes.css">
<link rel="stylesheet" href="/suape-brand/core/splash.css">

<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"></script>
<script type="module">
  import { exibirSplash } from '/suape-brand/vanilla/suape-splash.js';
  exibirSplash({ umaVezPorSessao: true });
</script>
```

---

## 5. Matriz de Acesso e Consumo

O `suape-brand` é um pacote de infraestrutura de design distribuído internamente. A matriz abaixo estabelece como cada sistema cliente integra e consome o kit:

| Sistema Consumidor | Responsável Técnico | Modo de Importação | Escopo Utilizado |
| :--- | :--- | :--- | :--- |
| **SADEPE** | Time de Sistemas Portuários | Submódulo Git em `src/suape-brand` | `SuapeSplash`, `tokens.css`, `SuapeLogo`, `SuapeCabecalho` |
| **Suape Drive** | Time de Aplicações Internas | Clone local ignorado no `.gitignore` | `EnvolverComSplash`, `ui.tsx` (Botões, Cartões, Entradas), `tokens.css` |
| **Prêmio Inova da Indústria** | Time de Portais Web | Arquivos estáticos servidos via CDN/Nginx | `core/componentes.css`, `suape-splash.js`, `tokens.css` |

### Regra de Versionamento nos Projetos
Para evitar cópias congeladas e desatualizadas, utilize submódulo Git:
```bash
git submodule add https://github.com/Complexo-Industrial-Suape/suape-brand.git
```
Ou adicione o diretório ao `.gitignore` do projeto consumidor e execute `git pull` durante o pipeline de integração contínua.

---

## 6. Contas e Cenários de Teste

Como este repositório contém apenas componentes estáticos e rotinas de animação, **ele não possui banco de dados, chaves de API nem contas de autenticação**.

### Cenários de Validação Visual Local

1. **Teste de Abertura em Tela Cheia**:
   Abra `vanilla/exemplo.html` e clique no botão *"Ver splash em tela cheia"*. O ciclo deve durar aproximadamente 2,9 segundos e liberar o fundo sem travar o ponteiro do mouse.
2. **Teste de Movimento Reduzido**:
   Ative a opção de redução de movimento no seu sistema operacional (ou no Chrome DevTools: `Rendering > Emulate CSS media feature prefers-reduced-motion: reduce`). A tela de abertura deve apresentar a marca montada instantaneamente, sem quedas ou tremores.
3. **Teste de Persistência de Sessão**:
   Recarregue a página com a opção `umaVezPorSessao: true`. A splash screen não deve ser disparada pela segunda vez dentro da mesma aba.

---

## 7. Fluxo de Publicação e Integração Contínua

As alterações de design e novos componentes seguem fluxo padronizado de integração e distribuição:

```mermaid
sequenceDiagram
    autonumber
    participant Dev as Desenvolvedor(a)
    participant Repo as suape-brand (GitHub)
    participant CI as Pipeline de Testes (CI)
    participant App as Projetos Consumidores (SADEPE, Drive, Inova)

    Dev->>Repo: Envia pull request com melhorias em core/ ou react/
    Repo->>CI: Dispara rotina de testes (npm run testar)
    CI->>CI: Valida animações, JSDOM e renderização estática
    CI-->>Repo: Status de aprovação dos testes
    Repo->>Repo: Merge na branch main com tag de versão
    App->>Repo: Executa git pull / submodule update no CI/CD próprio
    App->>App: Compila aplicação cliente com a versão atualizada da marca
```

---

## 8. Tabela de Ambientes e Demonstração

| Ambiente | Localização / URL | Finalidade |
| :--- | :--- | :--- |
| **Demonstração Vanilla Local** | `vanilla/exemplo.html` | Exibição visual dos tokens, componentes CSS, alternância de tema e paleta |
| **Referência de Implementação React** | `react/exemplo.tsx` | Demonstração de uso de formulários, validação, layout e `EnvolverComSplash` |
| **Homologação SADEPE** | Ambiente interno da autoridade portuária | Validação da splash screen em fluxo real com React 19 e Next.js |
| **Ambiente de Testes Suape Drive** | Ambiente de desenvolvimento do time de arquivos | Validação de componentes de UI (`SuapeCartao`, `SuapeEntrada`, `SuapeBotao`) |

---

## 9. Índice de Documentação

Para aprofundar nas especificações técnicas do repositório, consulte os documentos satélites em `docs/`:

- [`docs/architecture.md`](docs/architecture.md): Diagrama C4 Component, separação de bundles e decisões arquiteturais registradas (ADRs).
- [`docs/variables.md`](docs/variables.md): Tabela de tokens CSS, classes utilitárias e regras de fontes.
- [`docs/flows.md`](docs/flows.md): Ciclo de vida da animação, linha do tempo física e síntese de áudio.
- [`docs/tests.md`](docs/tests.md): Manual dos scripts de validação automatizada em `scripts/`.
- [`docs/audit-gap-matrix.md`](docs/audit-gap-matrix.md): Matriz forense de lacunas, compatibilidade técnica e histórico de auditoria.

Documentos de negócio e identidade visual:
- [`GUIA-DE-MARCA.md`](GUIA-DE-MARCA.md): Diretrizes de uso de logotipo, contraste visual e proibições de design.
- [`INSTRUCOES.md`](INSTRUCOES.md): Manual prático de integração para desenvolvedores e agentes de IA.

---

## 10. Débitos Técnicos e Pendências Conhecidas

A matriz completa de auditoria está detalhada em [`docs/audit-gap-matrix.md`](docs/audit-gap-matrix.md). Abaixo estão os principais pontos de atenção:

1. **Alerta de atributo `inert=""` no React 19 (reportado pelo SADEPE)**:
   Em `react/SuapeSplash.tsx`, o atributo `inert` é repassado como string vazia (`inert: ''`) para manter compatibilidade com React 18. O SADEPE opera em React 19, que tipa `inert` estritamente como booleano (`boolean`). Isso gera um aviso no console durante a montagem da splash screen: *"Warning: Received the string '' for the boolean attribute 'inert'"*. O funcionamento não é interrompido, mas a refatoração está mapeada como débito técnico de severidade média.
2. **GSAP como dependência externa**:
   O GSAP não é embutido no kit para evitar duplicação em bundles finais. O projeto consumidor precisa declarar `gsap` explicitamente no seu `package.json`.
3. **Resolução de fontes em App Router (Next.js)**:
   Os caminhos relativos em `core/fontes.css` podem exigir cópia dos arquivos `.otf` e `.ttf` para o diretório `public/fonts` em sistemas com configurações rígidas de carregamento de assets estáticos.
