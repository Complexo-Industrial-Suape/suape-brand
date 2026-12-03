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
  APPS["Sistemas Web e Portais Suape
(Equipes Internas e Terceirizadas)"]

  BRAND -->|"Cópia estática de tokens, fontes Matt, SVGs e componentes"| APPS
```

## Segurança consolidada

| Repositório | Segredos | Dependências | SQL injection | Headers |
|---|---|---|---|---|
| suape-brand | ok (nenhum segredo no código ou histórico git) | ok (0 vulnerabilidades em `npm audit`) | não se aplica | não se aplica (biblioteca de componentes front-end) |
