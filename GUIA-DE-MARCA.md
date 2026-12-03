# Guia de aplicação da marca — SUAPE Inovação

Regras práticas para aplicar a identidade visual nos sistemas da Coordenadoria.
Este documento extrai do manual institucional o que afeta decisões de código.
O PDF completo está disponível para consulta pública no Google Drive: [Acessar Manual de Identidade Visual de Suape (PDF)](https://drive.google.com/file/d/154VjAL91h3ZSnVLfwki4QChXGyZjBlGW/view?usp=sharing). Veja também [`assets/manual/LEIAME.md`](assets/manual/LEIAME.md).

---

## 1. Cores

| Cor | Hex | Token | Uso |
| :--- | :--- | :--- | :--- |
| Azul institucional | `#3257A4` | `--suape-azul` | Estrutura da marca, ações primárias, links |
| Amarelo inovação | `#FAB400` | `--suape-amarelo` | Sol central, destaques pontuais |

O amarelo é **acento, não cor de superfície**. Ele existe para chamar atenção a
um ponto por vez; usado em áreas grandes, perde a função e a marca fica estridente.

### Contraste

Branco sobre `#FAB400` dá razão de contraste ~1,9:1 — reprova em AA por larga
margem. Sempre use texto escuro sobre amarelo. O token de botão já faz isso:

```css
.suape-btn--destaque { background: var(--suape-amarelo); color: #1f1400; }
```

Azul `#3257A4` com branco dá ~7,4:1 — passa em AAA. Pode usar à vontade.

### Nunca

- Recolorir a marca para fora da paleta oficial.
- Aplicar gradiente sobre as peças da logo.
- Usar o azul e o amarelo em proporções equivalentes: a marca é azul com um
  ponto de amarelo, não bicolor.

---

## 2. Logo

### Formatos

| Formato | Proporção | Quando usar |
| :--- | :--- | :--- |
| **Horizontal** | 733,91 × 309,1 | Padrão. Cabeçalhos, rodapés, documentos |
| **Quadrado (CIN)** | 463,5 × 463,37 | Espaços estreitos, ícones de app, avatares, mobile |

### Área de respiro

Reserve, em volta da logo, uma margem livre igual à **altura do sol central**
(cerca de 1/4 da altura do isotipo). Nada entra nessa faixa — nem texto, nem
borda, nem outra logo.

### Tamanho mínimo

| Formato | Mínimo em tela | Mínimo impresso |
| :--- | :--- | :--- |
| Horizontal | 120 px de largura | 30 mm |
| Quadrado | 40 px de largura | 12 mm |

Abaixo disso o sol central vira um borrão. Se precisar de menos que o mínimo,
use o isotipo sozinho (`assets/logos/isotipo.svg`).

### Sobre fundo azul ou escuro

A marca vira **monocromática branca**. Nunca deixe a versão colorida sobre azul:
o azul da marca some no fundo.

```html
<!-- SVG embutido -->
<div class="suape-em-azul"> ... </div>

<!-- Como imagem -->
<img src="logo-horizontal.svg" class="suape-logo">  <!-- dentro de .suape-em-azul -->
```

Em React: `<SuapeLogo monocromatica />`. O `SuapeCabecalho variante="azul"` já
aplica sozinho.

Se você precisar que a logo acompanhe a cor do texto do contexto — em um botão
com estados de hover, por exemplo — use `currentColor` em vez de fixar branco:

```css
.meu-contexto { color: #ffffff; }
.meu-contexto .suape-azul,
.meu-contexto .suape-amarelo { fill: currentColor; }
```

Assim a marca muda junto com a cor do texto, sem precisar de uma regra por
estado. Vale só para a versão monocromática: a marca em cores nunca deve
herdar cor do contexto.

### Nunca

- Distorcer a proporção (esticar só na largura ou só na altura).
- Rotacionar a marca fora da animação de abertura.
- Aplicar sombra, contorno, brilho ou relevo.
- Recriar a tipografia "SUAPE" com fonte — são contornos vetoriais específicos.
- Separar o isotipo da tipografia inventando um novo arranjo. Use os arquivos
  prontos: `isotipo.svg` e `tipografia.svg`.

---

## 3. Tipografia

**Matt** é a fonte institucional. Pesos disponíveis: 300, 400 e 700 — com
itálicos. **Não existem 500 e 600**: o navegador sintetiza uma variação
distorcida se você pedir. Fique em 400 ou 700.

Os arquivos trazem "Trial" no nome, herdado do pacote original — SUAPE detém a
licença da família. Detalhes em
[`assets/fontes/LEIAME.md`](assets/fontes/LEIAME.md).

### Rótulos institucionais

O padrão da marca para rótulos e categorias é caixa alta com espaçamento aberto:

```html
<span class="suape-rotulo">COORDENADORIA DE INOVAÇÃO</span>
```

Use com moderação — caixa alta é mais lenta de ler. Serve para rótulos curtos,
nunca para frases.

---

## 4. Tela de abertura

> **Escopo de uso:** a tela de abertura animada (*splash screen*) é voltada **exclusivamente para sistemas internos desenvolvidos por Suape** (CTIC / CIN). **Sistemas desenvolvidos por empresas terceirizadas não devem incluir a splash screen.**

### Regras fixas

1. **Fundo branco.** A abertura oficial é sempre `#FFFFFF`. As variantes
   (off-white, escuro, transparente) existem para catálogo e demonstração.
2. **Marca em cores originais.** A regra monocromática vale para logo estática
   em interface, não para a animação.
3. **A legenda diz exatamente**: `SUAPE` no título e
   `COORDENADORIA DE INOVAÇÃO` no subtítulo.
4. **Uma vez por sessão.** Uma abertura de 3 segundos a cada navegação vira
   obstáculo. Use `umaVezPorSessao`.

### Linha do tempo (estilo `caindo`)

| Momento | O que acontece |
| :--- | :--- |
| 0,00 s | Caem os 4 cantos estruturais (intervalo 0,09 s) |
| 0,35 s | Caem os 4 diamantes internos (intervalo 0,08 s) |
| 0,72 s | Sol central despenca girando 360° e sacode o palco |
| 1,05 s | Caem as letras S · U · A · P · E (intervalo 0,11 s) |
| 1,75 s | Surge a legenda institucional |
| 2,05 s | Filete azul → amarelo se expande |
| 2,45 s | Pulso de conclusão (escala 1,03×) |

Duração total: ~2,9 s. No estilo `convergencia`, ~3,4 s.

Cada peça cai com `bounce.out` e sofre uma compressão de impacto ao tocar o
solo (*squash & stretch*) — é o que dá peso físico ao movimento. Os valores
estão em `core/animacao.js` e **são a especificação da marca**: alterá-los muda
a assinatura institucional.

### Som

Desligado por padrão, e por dois motivos: navegadores bloqueiam áudio sem
interação prévia, e som automático em sistema de trabalho incomoda. Ative só
onde houver um clique antes da abertura.

### Movimento reduzido

Quem configurou `prefers-reduced-motion: reduce` no sistema vê a marca já
montada. O kit detecta e trata sozinho — não desative isso.

---

## 5. Interface

### Hierarquia de botões

Um botão primário por tela — o que você quer que a pessoa faça. O resto é
contorno ou sutil.

| Variante | Uso |
| :--- | :--- |
| `primario` | Ação principal. Um por tela |
| `destaque` | Chamada excepcional. Raro |
| `contorno` | Ações secundárias |
| `sutil` | Ações terciárias, cancelar |
| `perigo` | Excluir, revogar. Sempre com confirmação |

### Cartão assinado

O fio azul → amarelo no topo (`suape-cartao--assinado`) marca destaque
institucional. Se todos os cartões da tela são assinados, nenhum é destaque.

### Espaçamento

Use a escala de tokens (`--suape-esp-1` a `--suape-esp-8`), não valores soltos.
Ela é múltipla de 4 px, o que mantém o alinhamento vertical consistente entre
telas feitas por pessoas diferentes.

---

## 6. Checklist antes de publicar

- [ ] Cores vêm dos tokens, não hardcoded
- [ ] Logo respeita área de respiro e tamanho mínimo
- [ ] Logo monocromática branca sobre fundo azul ou escuro
- [ ] Nenhum texto branco sobre amarelo
- [ ] **(Apenas sistemas internos Suape)** Splash com fundo branco e legenda no texto exato, exibida uma vez por sessão (terceirizadas não devem incluir splash)
- [ ] Testado com `prefers-reduced-motion` ligado
- [ ] Testado com teclado (foco visível em todos os controles)
- [ ] Licenciamento da fonte resolvido, se for publicação externa
