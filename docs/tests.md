# Guia de Testes Automatizados

Roteiro de execução dos testes de unidade, renderização e acessibilidade do repositório `suape-brand`.

---

## 1. Suíte de Testes Disponível

Os scripts de teste residem na pasta `scripts/` e rodam no Node.js com suporte a ESM e JSX:

| Arquivo de Teste | Escopo Avaliado | Ferramentas |
| :--- | :--- | :--- |
| `scripts/testar-animacao.mjs` | Motor de animação GSAP, tempos, squash & stretch, callbacks e acessibilidade de movimento | Node.js + JSDOM + GSAP |
| `scripts/testar-vanilla.mjs` | Módulo vanilla `exibirSplash`, injeção no DOM, persistência em `sessionStorage` e remoção | Node.js + JSDOM |
| `scripts/testar-componentes.tsx` | Renderização estática (SSR), ARIA labels, ids únicos via `useId` e contratos dos componentes React | esbuild + React Server + JSDOM |
| `scripts/gerar-assets.py` | Extração de paths de SVG das pranchetas e integridade geométrica das peças | Python 3 |

---

## 2. Como Executar os Testes

### Pré-requisitos
- Node.js versão 18 ou superior instalada.
- Dependências locais instaladas via `npm install`.

### Executar Toda a Suíte
Execute o comando configurado no `package.json`:

```bash
npm run testar
```

> **Aviso para ambiente Windows PowerShell**: Se o terminal bloquear a execução com erro de `PSSecurityException` devido à política restritiva de scripts do PowerShell, execute através do prompt de comando tradicional:
> ```powershell
> cmd.exe /c "npm run testar"
> ```

### Executar Testes Isolados

#### 1. Teste do Motor de Animação
Verifica as quatro combinações de formato e estilo da marca, além da checagem de movimento reduzido:
```bash
node scripts/testar-animacao.mjs
```

#### 2. Teste do Módulo Vanilla
Valida injeção direta no DOM, remoção pós-animação e controle de sessão única:
```bash
node scripts/testar-vanilla.mjs
```

#### 3. Teste dos Componentes React
Compila o arquivo TSX temporariamente via `esbuild` e executa a asserção no Node:
```bash
npm run testar:componentes
```

#### 4. Validação e Compilação dos Assets Vetoriais
Se arquivos em `fontes-originais/` forem atualizados, execute:
```bash
python scripts/gerar-assets.py
```

---

## 3. Matriz de Cobertura e Asserções

### Animação (`testar-animacao.mjs`)
- [x] **Duração da linha do tempo**: Entre 2,5s e 5,0s para garantir fidelidade à especificação.
- [x] **Deslocamento inicial das peças**: Certifica que os blocos iniciam fora do viewBox (`y != 0`).
- [x] **Encaixe final**: Confirma que todas as 14 peças (horizontal) e 6 peças (quadrado) convergem para suas coordenadas finais com precisão.
- [x] **Squash & Stretch**: Assegura que transformações de impacto retornam para escala `1.0`.
- [x] **Sincronia de áudio**: Testa envio de eventos de impacto para cada peça do modelo montado.
- [x] **Movimento reduzido**: Garante montagem estática sem transições quando `prefers-reduced-motion` está ativo.

### Acessibilidade e Componentes (`testar-componentes.tsx`)
- [x] **Rótulos ARIA**: `SuapeLogo` apresenta descrição acessível com texto institucional.
- [x] **Prevenção de submit acidental**: `SuapeBotao` declara explicitamente `type="button"` por padrão.
- [x] **Vínculo de formulário**: `SuapeEntrada` amarra rótulos, mensagens de erro e dicas auxiliares através de `id`, `htmlFor` e `aria-describedby`.
- [x] **Unicidade de IDs**: Instâncias simultâneas de campos geram identificadores distintos via `useId` do React, evitando colisões no DOM.
- [x] **Aparência monocromática**: Aplica classe `.suape-em-azul` para inversão de contraste sobre fundos escuros.
