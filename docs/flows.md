# Fluxos Operacionais e Ciclo de Vida da Animação

Detalhamento da linha do tempo, sincronia de áudio e ciclo de vida da tela de abertura (`SuapeSplash`).

---

## 1. Ciclo de Vida do Componente Splash

A tela de abertura opera como um portão de entrada para os sistemas consumidores. Ela impede interação e leitura antecipada da interface principal até que a marca institucional complete sua montagem.

```mermaid
sequenceDiagram
    autonumber
    participant App as Aplicação Consumidora
    participant Wrapper as EnvolverComSplash / Wrapper
    participant Splash as SuapeSplash / Vanilla DOM
    participant GSAP as Motor GSAP (core/animacao.js)
    participant Som as GerenciadorDeSom (Web Audio)
    participant DOM as Árvore Principal do App

    App->>Wrapper: Inicializa aplicação
    Wrapper->>Wrapper: Checa flag em sessionStorage (se umaVezPorSessao=true)
    alt Sessão já iniciada anteriormente
        Wrapper->>App: Libera renderização imediata sem splash
    else Primeira visita na sessão
        Wrapper->>DOM: Aplica atributo 'inert' e oculta da acessibilidade
        Wrapper->>Splash: Monta contêiner em tela cheia (z-index: 99999)
        Splash->>GSAP: Inicia linha do tempo oficial
        
        loop Queda das peças (Caindo)
            GSAP->>GSAP: Anima blocos com bounce.out e squash & stretch
            opt Se som estiver habilitado e usuário interagiu
                GSAP->>Som: Dispara tocarImpacto(frequência, peso)
            end
        end

        GSAP->>GSAP: Sol central cai rotacionando 360 graus
        GSAP->>GSAP: Queda das letras S-U-A-P-E
        GSAP->>GSAP: Revela legenda institucional e expande filete
        opt Se som habilitado
            GSAP->>Som: Dispara tocarConclusao() (Arpejo Mi maior)
        end
        GSAP->>Splash: Dispara callback aoFinalizar()

        Splash->>Splash: Inicia transição de fade-out (600ms)
        Splash->>Wrapper: Desmonta contêiner da splash
        Wrapper->>DOM: Remove atributo 'inert'
        Wrapper->>App: Libera foco do teclado e leitor de tela
    end
```

---

## 2. Linha do Tempo da Animação

Os tempos abaixo constam no arquivo `core/animacao.js` e compõem a assinatura visual da marca:

### Estilo `caindo` (~2,89 segundos totais)

| Tempo Inicial | Elementos em Movimento | Efeito Físico | Som Associado |
| :--- | :--- | :--- | :--- |
| **0,00 s** | 4 cantos estruturais (intervalo de 0,09 s) | Queda vertical com `bounce.out` e achatamento | Impacto grave (320 Hz) |
| **0,35 s** | 4 nós internos (intervalo de 0,08 s) | Queda com amortecimento | Impacto médio (420 Hz) |
| **0,72 s** | Sol central | Rotação completa de 360° e leve tremor no palco | Impacto duplo pesado |
| **1,05 s** | Letras S · U · A · P · E (intervalo de 0,11 s) | Queda sequencial da esquerda para a direita | Impactos agudos decrescentes |
| **1,75 s** | Legenda institucional | Opacidade progressiva (fade-in) | Silêncio |
| **2,05 s** | Filete azul para amarelo | Expansão horizontal da largura | Silêncio |
| **2,45 s** | Marca completa montada | Pulso sutil de escala (1,03x) e retorno | Arpejo de Mi maior (E5 a E6) |

### Estilo `convergencia` (~3,40 segundos totais)
Utilizado em aberturas mais contidas ou telas menores. As peças não despencam do teto do palco; elas deslizam com desaceleração exponencial vindas das margens para o centro.

---

## 3. Síntese Sonora e Políticas de Áudio

O kit dispensa arquivos de mídia externos. Toda a trilha é sintetizada em tempo de execução via Web Audio API (`core/som.js`):

- **Oscilador de impacto**: Onda triangular ou senoidal com queda exponencial de frequência (*glissando* descendente) em 80ms a 120ms.
- **Acorde de conclusão**: Quatro osciladores senoidais disparados em cascata a cada 60ms nas frequências de `659.25 Hz` (E5), `830.61 Hz` (G#5), `987.77 Hz` (B5) e `1318.51 Hz` (E6).

### Política dos Navegadores
Navegadores modernos impedem que o `AudioContext` emita som sem um clique ou toque anterior do usuário no documento. Portanto:
- A propriedade `som` vem desativada por padrão (`som = false`).
- Se o desenvolvedor ativar `som = true` em uma inicialização automática fria, o contexto entra em estado `suspended` e nenhuma falha bloqueia o renderizador.

---

## 4. Tratamento de Acessibilidade (Movimento Reduzido)

O sistema verifica se o usuário marcou `prefers-reduced-motion: reduce` no sistema operacional:

```javascript
const prefereMovimentoReduzido =
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;
```

Se a condição for verdadeira:
1. O motor ignora a sequência de quedas, rotações e tremores.
2. Invoca imediatamente `montarSemAnimacao()`.
3. A marca surge pronta na tela, preservando o conforto de usuários com sensibilidade vestibular.
