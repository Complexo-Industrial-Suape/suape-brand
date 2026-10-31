# Catálogo de sistemas

Atualizado em 2026-10-30. Gerado pela skill scan-systems.

| Repositório | Commit analisado | O que faz | Partes publicáveis | Banco | Arquivos | Cron | Veredito GCP | Pendências bloqueantes | Relatório |
|---|---|---|---|---|---|---|---|---|---|
| suape-brand | 4a44aaf | Kit de identidade visual e design system da Coordenadoria de Inovação de Suape (tokens CSS, fontes Matt, animação GSAP da splash screen e componentes React/Vanilla). | nenhuma (biblioteca consumida em build) | nenhum | não | não | pronto | 0 | [systems/suape-brand.md](systems/suape-brand.md) |

## Dependências entre sistemas

```mermaid
flowchart LR
  BRAND["suape-brand
(@suape/marca)"]
  SD["suape-drive
(SPA React)"]
  APPS["Demais sistemas web de Suape"]

  BRAND -->|"Tokens CSS, fontes Matt e componentes React"| SD
  BRAND -->|"Clone local ignorado no git"| APPS
```

## Segurança consolidada

| Repositório | Segredos | Dependências | SQL injection | Headers |
|---|---|---|---|---|
| suape-brand | ok (nenhum segredo no git) | não verificado (sem `package-lock.json`; `peerDependencies`: `gsap`, `react`, `react-dom`) | não se aplica | não se aplica (biblioteca de componentes front-end) |
