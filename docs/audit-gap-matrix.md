# Matriz Forense de Lacunas e Compatibilidade

Auditoria de disparidades entre especificação, código-fonte e ecossistemas consumidores do kit `suape-brand`.

---

## 1. Matriz de Lacunas e Pendências Identificadas

| ID | Item Auditado | Severidade | Comportamento no Código | Impacto / Relato do Consumidor | Resolução Recomendada |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **GAP-01** | Atributo `inert=""` no React 19 | **Resolvido** | `react/SuapeSplash.tsx` passava `inert: ''` para React 18, gerando alerta de tipo booleano em aplicações React 19. | Aplicações em React 19 exibiam warning no console durante a montagem da splash screen. | **Corrigido**: detecção da versão principal do React (`IS_REACT_19`) passando `inert: true` no React 19+ e `inert: ''` no React 18. |
| **GAP-02** | Dependência não empacotada do GSAP | **Média** | O GSAP é declarado como `peerDependencies` (`^3.12.0`) no `package.json`. | Se o consumidor clonar o repositório e esquecer de rodar `npm install gsap` no projeto principal, a aplicação falha ao importar `SuapeSplash` ou `MarcaAnimada`. | Manter documentação explícita de instalação do GSAP no Quickstart do README e nas instruções de integração. |
| **GAP-03** | Caminhos relativos de fontes no bundler | **Baixa** | `core/fontes.css` usa caminhos relativos `../assets/fontes/Matt_Trial-*`. | Bundlers como Next.js (App Router) podem emitir avisos ou falhar ao resolver fontes fora da pasta `public/` caso o repositório seja consumido como pasta clonada sem aliases configurados. | Documentar receita de cópia de fontes para `public/fonts` em projetos Next.js ou configuração de asset loaders. |
| **GAP-04** | Bloqueio de Áudio em Abertura Automática | **Baixa** | `core/som.js` inicializa `AudioContext` sem gesto humano prévio se `som = true`. | Navegadores modernos (Chrome, Firefox, Safari) bloqueiam áudio automático, mantendo o contexto suspenso e exibindo avisos de política de autoplay. | Mantido desligado por padrão (`som = false`). O sistema só deve habilitar áudio em resposta a eventos iniciados pelo operador. |
| **GAP-05** | Divergência de Modo Escuro com Tailwind | **Baixa** | `core/tokens.css` baseia o tema escuro no atributo `[data-tema="escuro"]`. | Sistemas que utilizam Tailwind configurado com a estratégia `darkMode: 'class'` (adicionando a classe `.dark` na tag `<html>`) não ativam automaticamente as variáveis escuras do kit. | Adicionar no projeto consumidor um script de sincronização que aplique tanto `class="dark"` quanto `data-tema="escuro"`. |
| **GAP-06** | Manual de Identidade Visual PDF Desacoplado | **Informativa**| O manual original de 146 MB não está versionado no repositório Git. | Usuários que precisam de definições gráficas de impressão precisam solicitar o arquivo original à Coordenadoria de Inovação. | O arquivo `GUIA-DE-MARCA.md` cobre todas as regras técnicas de desenvolvimento; link institucional do PDF deve ser mantido em `assets/manual/LEIAME.md`. |

---

## 2. Detalhamento Técnico do GAP-01: `inert=""` no React 19

### Diagnóstico no Código
No arquivo `react/SuapeSplash.tsx` (linhas 15 a 19):

```typescript
/* Atributo `inert` como string, não booleano: o React 19 tipa `inert` como
   boolean, mas o 18 não o conhece e o repassaria como atributo desconhecido.
   Passar por spread não tipado atende às duas versões sem aviso no console. */
const INERTE = { inert: '' } as Record<string, unknown>;
```

E no retorno JSX do wrapper:
```tsx
<div {...(exibindo ? INERTE : {})} style={{ display: 'contents' }}>
  {children}
</div>
```

### Análise Forense
1. **No React 18**: O JSX não possuía a propriedade `inert` em `HTMLAttributes<HTMLDivElement>`. Passar `inert={true}` provocava erro de compilação no TypeScript ou aviso de atributo desconhecido em versões antigas. O spread com string vazia contornava a limitação.
2. **No React 19**: A tipagem de `HTMLAttributes` inclui oficialmente `inert?: boolean`. O motor do React 19 passa a tratar o atributo conforme a especificação HTML moderna: valores booleanos devem ser renderizados como presença/ausência do atributo, e passar strings arbitrárias dispara advertência de hidratação e console.
3. **Impacto em aplicações React 19**: Ao inicializar com `EnvolverComSplash`, o console do navegador registrava o alerta de tipagem a cada montagem inicial.

### Solução Aplicada
`react/SuapeSplash.tsx` passou a verificar `version` exportado pelo `react` (`IS_REACT_19`) para enviar `inert: true` no React 19+ e `inert: ''` no React 18, eliminando o alerta sem quebrar a retrocompatibilidade.
