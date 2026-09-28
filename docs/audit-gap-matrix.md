# Matriz Forense de Lacunas e Compatibilidade

Auditoria de disparidades entre especificação, código-fonte e ecossistemas consumidores do kit `suape-brand`.

---

## 1. Matriz de Lacunas e Pendências Identificadas

| ID | Item Auditado | Severidade | Comportamento no Código | Impacto / Relato do Consumidor | Resolução Recomendada |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **GAP-01** | Atributo `inert=""` no React 19 | **Média** | `react/SuapeSplash.tsx` passa `{ inert: '' } as Record<string, unknown>` via spread para manter retrocompatibilidade com React 18. | **Reportado pelo SADEPE**: O SADEPE opera em React 19, onde `inert` é nativo e tipado como `boolean`. O React 19 gera alerta no console em tempo de execução: *"Warning: Received the string '' for the boolean attribute 'inert'. Did you intend to pass inert={true}?"*. | Refatorar para detecção de versão ou passar valor booleano condicional (`inert={true}` no React 19). |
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
3. **Situação no SADEPE**: O SADEPE adota React 19. Ao inicializar o painel portuário com `EnvolverComSplash`, o console do navegador registra o alerta de tipagem a cada montagem inicial.

### Solução Proposta para Próxima Versão
Atualizar a definição do objeto de isolamento para avaliar a existência de suporte booleano, ou tipar o elemento de forma compatível:

```typescript
const INERTE: React.HTMLAttributes<HTMLDivElement> = {
  // @ts-expect-error compatibilidade cruzada React 18 e 19
  inert: true,
};
```
Isso silencia o console do React 19 sem quebrar o comportamento de bloqueio visual e de acessibilidade no React 18.
