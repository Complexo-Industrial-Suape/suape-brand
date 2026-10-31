# suape-brand

- Repositório: git@github.com:Complexo-Industrial-Suape/suape-brand.git
- Commit analisado: 4a44aaf · data da varredura: 2026-10-30
- Gerado por: scan-systems, varredura sequencial
- Cartilha de referência: [Repositório](https://github.com/Complexo-Industrial-Suape/.github/blob/main/profile/cartilha/03-repositorio.md), [Pronto para o GCP](https://github.com/Complexo-Industrial-Suape/.github/blob/main/profile/cartilha/04-pronto-para-o-gcp.md) e [Documentação](https://github.com/Complexo-Industrial-Suape/.github/blob/main/profile/cartilha/05-documentacao.md)

## Resumo para a infraestrutura

- O que o sistema faz: Biblioteca de identidade visual e design system da Coordenadoria de Inovação de Suape (`@suape/marca`). Fornece tokens CSS, fontes institucionais Matt, SVGs vetoriais gerados a partir das pranchetas originais, motor de animação GSAP + Web Audio API para a splash screen e componentes de interface para React (`react/`) e JavaScript puro (`vanilla/`).
- Veredito: **pronto para provisionar** (biblioteca compartilhada em tempo de build; não demanda provisionamento de serviço próprio no Cloud Run, Cloud SQL ou Secret Manager)
- Partes publicáveis: nenhuma parte publicável como serviço no Cloud Run (pacote de código-fonte e assets consumido localmente por outros projetos via `git clone` ignorado no git, conforme regra 4.1 da cartilha)
- Banco: nenhum
- Armazenamento de arquivos: nenhum (assets estáticos versionados em `assets/` e `core/`)
- Tarefas agendadas: nenhuma
- Sinais para dimensionamento: não gera contêiner nem serviço de execução na nuvem; os arquivos CSS, SVGs, fontes e componentes TS/JS são empacotados no build de cada sistema consumidor.

## 1. Prontidão para o GCP (itens 4.1, 4.2 e 4.3 da cartilha)

| Item | Veredito | Evidência | Observação |
|---|---|---|---|
| 4.1 Repositório na org Complexo-Industrial-Suape | atendido | [package.json:9](../../package.json#L9) | Remoto `git@github.com:Complexo-Industrial-Suape/suape-brand.git`. |
| 4.1 Nome em kebab-case | atendido | [package.json:9](../../package.json#L9) | Nome `suape-brand` em kebab-case. |
| 4.1 Branches existentes (informativo, nunca pendente) | não se aplica | [package.json:3](../../package.json#L3) | `main`. |
| 4.1 Nenhum segredo commitado | atendido | [.gitignore:1](../../.gitignore#L1) | Nenhum segredo, token ou credencial no índice ou no histórico git. |
| 4.1 .env.example com todos os nomes e sem valores reais | não se aplica | [package.json:1](../../package.json#L1) | Biblioteca estática de componentes e CSS; não lê nenhuma variável de ambiente. |
| 4.1 suape-brand fora do git (nem submódulo, nem commitado) | não se aplica | [README.md:10](../../README.md#L10) | Este é o próprio repositório de origem `suape-brand`; o `README.md:10-20` documenta a instrução para que projetos consumidores o adicionem ao `.gitignore`. |
| 4.2 Stack padrão (Python 3.14 + Flask/FastAPI/Django; React + Vite) ou exceção justificada | atendido | [package.json:40](../../package.json#L40) | Componentes em React 18/19 + TypeScript e CSS/JS puro compatíveis com projetos React + Vite. |
| 4.2 Dockerfile em cada parte publicável | não se aplica | [package.json:5](../../package.json#L5) | Biblioteca compartilhada (`"private": true`), sem serviço ou job publicável no Cloud Run. |
| 4.2 Estrutura web/ api/ docs/ infra/ (front e back no mesmo repo, mesmo em container único) | não se aplica | [package.json:13](../../package.json#L13) | Pacote de design system estruturado em `core/`, `react/`, `vanilla/` e `assets/`. |
| 4.2 Porta via variável PORT | não se aplica | [package.json:5](../../package.json#L5) | Não executa servidor HTTP. |
| 4.2 Configuração só por variáveis de ambiente | não se aplica | [package.json:5](../../package.json#L5) | Não possui parâmetros de ambiente nem endpoints de rede. |
| 4.2 Health 200: /health ou o par /livez + /readyz (/healthz não serve) | não se aplica | [package.json:5](../../package.json#L5) | Biblioteca cliente sem processo servidor. |
| 4.2 Sem dependência de outro provedor de nuvem | atendido | [package.json:40](../../package.json#L40) | Zero dependências de provedores de nuvem; `peerDependencies` restritas a `gsap`, `react` e `react-dom`. |
| 4.2 Testes rodam com um comando | atendido | [package.json:27](../../package.json#L27) | `npm run testar` executa `testar-animacao.mjs`, `testar-vanilla.mjs` e `testar:componentes`. |
| 4.2 Sem CVE alta ou crítica nas dependências | não verificado | [package.json:49](../../package.json#L49) | Repositório de biblioteca sem `package-lock.json` versionado; auditoria requer `npm i --package-lock-only` local. |
| 4.3 Documentação obrigatória completa (ver tabela abaixo) | atendido | [README.md:1](../../README.md#L1), [INSTRUCOES.md:1](../../INSTRUCOES.md#L1), [GUIA-DE-MARCA.md:1](../../GUIA-DE-MARCA.md#L1) | Documentação completa de uso, regeneração de assets, testes e regras de marca; C4 não se aplica por não ser um sistema implantável. |
| 4.3 README, badges e diagramas sem pipeline inexistente | atendido | [README.md:1](../../README.md#L1) | Nenhuma referência a pipeline inexistente. |
| 4.3 .env.example coerente com o código | não se aplica | [package.json:1](../../package.json#L1) | Não utiliza variáveis de ambiente. |

### Documentação obrigatória (seção 4.3)

| Item | Antes desta varredura | Depois | Bloqueia? |
|---|---|---|---|
| README.md: o que faz, como rodar localmente, como rodar os testes | completo | completo | não |
| docs/architecture/c4-context.md | não se aplica (biblioteca de design system sem runtime próprio) | não se aplica | não |
| docs/architecture/c4-containers.md | não se aplica (biblioteca de design system sem contêineres) | não se aplica | não |
| docs/systems/suape-brand.md (este arquivo) | ausente | gerado | não |
| docs/SYSTEMS_CATALOG.md | ausente | gerado | não |
| Variáveis lidas no código documentadas por nome | completo (0 de 0 variáveis lidas no código) | 0 de 0 documentadas | não |

## 2. Partes publicáveis

| Parte | Pasta | Dockerfile | Imagem base | Porta (lê PORT?) | Comando de start | Health | USER |
|---|---|---|---|---|---|---|---|
| nenhuma (biblioteca `@suape/marca`) | `./` (`core/`, `react/`, `vanilla/`, `assets/`) | não se aplica | não se aplica | não se aplica | não se aplica | não se aplica | não se aplica |

### Diagrama de contêineres

```mermaid
flowchart LR
  FONTES["fontes-originais/
(Pranchetas SVG oficiais)"]
  GEN["scripts/gerar-assets.py
(Extrator Python)"]
  CORE["core/ + assets/
(tokens.css, fontes Matt, logo-data.js, animacao.js)"]
  REACT["react/
(SuapeLogo, SuapeSplash, UI, Layout)"]
  VANILLA["vanilla/
(suape-splash.js)"]
  APPS["Sistemas Consumidores Suape
(React / Vite / Next / HTML)"]

  FONTES -->|"Leitura vetorial"| GEN
  GEN -->|"Gera SVGs e logo-data.js"| CORE
  CORE -->|"Importado por"| REACT
  CORE -->|"Importado por"| VANILLA
  REACT -->|"Empacotado no build"| APPS
  VANILLA -->|"Servido como módulo ES"| APPS
```

## 3. Variáveis de ambiente e segredos

Não há variáveis de ambiente nem segredos lidos no código ou nos scripts (buscas realizadas por `process.env`, `import.meta.env` e `os.environ` em `core/`, `react/`, `vanilla/` e `scripts/`).

## 4. Dados

### Banco de dados

Não há banco de dados no repositório. O estado de exibição única da tela de abertura por sessão (`umaVezPorSessao`) utiliza apenas `sessionStorage` no navegador do usuário ([vanilla/suape-splash.js:1](../../vanilla/suape-splash.js#L1)).

### Migrations

- Ferramenta e pasta: não se aplica.
- Como e quando rodam hoje: não se aplica.
- Riscos: nenhum.

### Armazenamento de arquivos e disco local

| Parte | O que grava | Onde | Persiste no Cloud Run? | Evidência |
|---|---|---|---|---|
| `scripts/gerar-assets.py` (manutenção local) | SVGs individuais e `core/logo-data.js` extraídos de `fontes-originais/` | `assets/logos/` e `core/logo-data.js` (versionados no git) | não se aplica (executado apenas em desenvolvimento ao atualizar a marca) | [scripts/gerar-assets.py:20](../../scripts/gerar-assets.py#L20) |

## 5. Tarefas agendadas e integrações externas

### Tarefas agendadas

Não há tarefas agendadas nem cron jobs no repositório.

### Integrações externas

Não há integrações externas de runtime (o exemplo estático em [vanilla/exemplo.html:1](../../vanilla/exemplo.html#L1) e o snippet do [README.md:79](../../README.md#L79) referenciam o CDN público `cdnjs.cloudflare.com` apenas como exemplo de carregamento do GSAP em páginas HTML sem bundler).

## 6. Rotas da API

Não há servidor HTTP nem rotas de API no repositório. O pacote exporta módulos ES e folhas de estilo declarados em [package.json:13-24](../../package.json#L13-L24):
- `.` -> [react/index.ts:1](../../react/index.ts#L1)
- `./core/animacao` -> [core/animacao.js:1](../../core/animacao.js#L1)
- `./core/som` -> [core/som.js:1](../../core/som.js#L1)
- `./core/logo-data` -> [core/logo-data.js:1](../../core/logo-data.js#L1)
- `./vanilla` -> [vanilla/suape-splash.js:1](../../vanilla/suape-splash.js#L1)
- `./css/{tokens,fontes,base,componentes,splash}` -> `core/*.css`

Rotas sem autenticação ou chamadas por sistema externo (webhook, Cloud Scheduler): nenhuma.

## 7. Testes

| Parte | Comando | Arquivos de teste | Executado? | Resultado | Cobertura |
|---|---|---|---|---|---|
| `@suape/marca` (`core`, `vanilla`, `react`) | `npm run testar` | [scripts/testar-animacao.mjs:1](../../scripts/testar-animacao.mjs#L1), [scripts/testar-vanilla.mjs:1](../../scripts/testar-vanilla.mjs#L1), [scripts/testar-componentes.tsx:1](../../scripts/testar-componentes.tsx#L1) | não executado (`node_modules` não instalado no diretório somente-leitura) | não executado: requer `npm install` prévio de `jsdom`, `gsap`, `react` e `esbuild` | não medida |

## 8. Segurança

| Verificação | Ferramenta usada | Resultado | Achados (severidade, arquivo:linha) |
|---|---|---|---|
| Segredos no código e no histórico | `git ls-files`, `git log --all` e busca por chaves | aprovado | Nenhum segredo no código ou no histórico. |
| Segredo com valor padrão no código | Busca estática | aprovado | Nenhum segredo utilizado. |
| Dependências (CVE) | Inspeção de `package.json` | não verificado | Sem `package-lock.json` no repositório; `peerDependencies` de runtime resumem-se a `gsap`, `react` e `react-dom`. |
| SQL injection | Busca estática | não se aplica | Sem banco de dados. |
| Headers HTTP e CORS | Inspeção de componentes DOM/SVG | aprovado | Geometria SVG em `core/logo-data.js` é gerada estaticamente de `fontes-originais/` sem interpolar entrada de usuário. |

### Vulnerabilidades em dependências

Não verificado por ausência de `package-lock.json` (biblioteca consumida pelo bundler da aplicação hospedeira).

### Fluxos de acesso e permissões

Não se aplica: biblioteca de interface gráfica sem autenticação ou controle de acesso.

## 9. Não verificado

| O quê | Motivo | Como o dev fecha |
|---|---|---|
| Execução de `npm run testar` e `npm audit` | O repositório não possui `node_modules` nem `package-lock.json` e o diretório de origem está em modo somente-leitura | Executar `npm install && npm run testar && npm audit` em cópia local com escrita habilitada. |

## 10. Pendências (viram issues)

| # | Título da issue | Bloqueia? | Item da cartilha | Arquivo |
|---|---|---|---|---|
| 1 | Remover a recomendação de `git submodule add` do `README.md:38-45`, pois a seção 4.1 da cartilha proíbe `suape-brand` como submódulo git nos projetos consumidores | não | 4.1 suape-brand fora do git | [README.md:38](../../README.md#L38) |
