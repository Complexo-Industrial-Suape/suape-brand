# Manual de Identidade Visual

O PDF oficial **não está versionado neste repositório**.

## Por quê

O arquivo tem 146 MB — 30 páginas com 50 imagens em resolução de impressão.
Duas consequências práticas:

1. O GitHub rejeita arquivos acima de 100 MB. O push simplesmente falha.
2. Este kit é consumido por `git clone` dentro de cada projeto. Versionar o
   manual faria toda pessoa, em todo projeto, e todo pipeline de CI baixar
   146 MB de um documento que nenhum código lê.

O manual é material de consulta humana. O que o **código** precisa saber sobre
a marca já está extraído em [`../../GUIA-DE-MARCA.md`](../../GUIA-DE-MARCA.md):
cores, área de respiro, tamanhos mínimos, regras de aplicação sobre fundo
azul, contraste, o que nunca fazer.

## Onde encontrar o PDF

O arquivo está com a Coordenadoria de Inovação. Quando houver um endereço
estável — Drive institucional, SharePoint, intranet — registre-o aqui:

```
Local do manual: https://drive.google.com/file/d/154VjAL91h3ZSnVLfwki4QChXGyZjBlGW/view?usp=sharing
```

## Se precisar versioná-lo mesmo assim

Use Git LFS, e tenha em mente que a conta da organização é plano gratuito
(1 GB de armazenamento e 1 GB de tráfego por mês — alguns clones esgotam a
cota):

```bash
git lfs install
git lfs track "assets/manual/*.pdf"
git add .gitattributes assets/manual/
```

A alternativa melhor é gerar uma versão comprimida do PDF, com imagens em
resolução de tela em vez de impressão. Um manual de 30 páginas costuma caber
em poucos megabytes assim, e continua perfeitamente legível na tela.
