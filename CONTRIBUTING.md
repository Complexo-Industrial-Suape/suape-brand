# Como Contribuir com o `suape-brand`

Este repositório centraliza a identidade visual oficial e os componentes de interface dos sistemas do Complexo Industrial Portuário de Suape (CTIC / CIN).

## Antes de alterar qualquer arquivo

1. Leia [`GUIA-DE-MARCA.md`](GUIA-DE-MARCA.md) e [`INSTRUCOES.md`](INSTRUCOES.md).
2. **Nunca edite caminhos SVG (`<path d="...">`) manualmente** em `core/logo-data.js` ou `assets/logos/`. Qualquer ajuste vetorial deve partir de `fontes-originais/` e ser regenerado via `npm run gerar-assets`.
3. **Nunca altere os tempos da animação (`TEMPOS`)**, a legenda institucional (`SUAPE / COORDENADORIA DE INOVAÇÃO`) ou as cores oficiais (`#3257A4`, `#FAB400`) sem validação da CIN e da CCOM.
4. **Nunca adicione pesos `500` ou `600` para a fonte Matt** — a família possui apenas `300`, `400` e `700` (homologados `400` e `700`).

## Fluxo de desenvolvimento e validação

```bash
npm install
npm run testar
npm run typecheck
```

Todos os testes (`testar-animacao.mjs`, `testar-vanilla.mjs`, `testar:componentes`) e a checagem estrita de TypeScript (`strict: true`) devem passar antes da abertura do Pull Request.

## Padrão de Commits e Pull Requests

- Use **Conventional Commits** (`feat:`, `fix:`, `docs:`, `test:`, `refactor:`, `chore:`).
- Assine seus commits com chave SSH (`git commit -S`, selo `Verified` no GitHub).
- Não inclua arquivos `.env`, credenciais, URLs internas ou caminhos absolutos de máquina local nos arquivos versionados.
