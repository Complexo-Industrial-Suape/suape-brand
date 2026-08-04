# Tipografia institucional — Matt

**SUAPE detém a licença desta família.** Os arquivos podem ser usados nos
sistemas da instituição, incluindo incorporação como webfont.

## Arquivos

| Arquivo | Peso | Estilo |
| :--- | :--- | :--- |
| `Matt_Trial-Light-BF670897ed27830.ttf` | 300 | normal |
| `Matt_Trial-LightItalic-BF670897ece0acb.ttf` | 300 | itálico |
| `Matt_Trial-Regular.otf` | 400 | normal |
| `Matt_Trial-RegularItalic-BF670897ed2eb9c.ttf` | 400 | itálico |
| `Matt_Trial-Bold.otf` | 700 | normal |
| `Matt_Trial-BoldItalic-BF670897ec4353a.ttf` | 700 | itálico |

O sufixo `Trial` nos nomes veio do pacote de arquivos original e não reflete a
situação de licenciamento. Os nomes foram mantidos como estão para que a
correspondência com os arquivos que a instituição recebeu continue óbvia.

## Como o CSS referencia

`core/fontes.css` declara a família como `'Matt'` — sem "Trial". Se um dia os
arquivos forem substituídos por outra remessa, basta trocar os arquivos e os
`url(...)` do CSS: nenhum componente muda.

## Pesos disponíveis

Só existem **300, 400 e 700**. Não há 500 nem 600 — pedir esses pesos faz o
navegador sintetizar uma variação distorcida da 400. Os tokens
`--suape-peso-*` já refletem apenas os pesos reais.

## Reserva

A pilha em `core/tokens.css` termina em Outfit, Inter e nas fontes de sistema:

```css
--suape-fonte: 'Matt', 'Outfit', 'Inter', -apple-system, ..., sans-serif;
```

Isso cobre o intervalo até a fonte carregar e o caso de um ambiente onde os
arquivos não estejam disponíveis (um protótipo em CodePen, por exemplo).

## Nota sobre a logo

A tipografia "SUAPE" da marca são **contornos vetoriais**, não texto. A logo
não depende da fonte estar carregada, instalada ou licenciada — ela renderiza
igual em qualquer ambiente.
