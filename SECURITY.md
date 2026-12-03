# Política de Segurança

## Escopo do Repositório

O `suape-brand` é uma biblioteca estática de identidade visual (CSS, SVG, fontes e componentes React/Vanilla). Ele não executa servidor próprio, não possui banco de dados e não armazena segredos ou variáveis de ambiente.

## Como Reportar Vulnerabilidades

Se você identificar qualquer falha de segurança neste repositório (por exemplo, vulnerabilidade em dependência, risco de XSS nos componentes ou exposição indevida de dados):

1. **Não abra uma issue pública** no GitHub.
2. Utilize o recurso **GitHub Security Advisories** (*Report a vulnerability* na aba *Security* do repositório) ou comunique diretamente o fiscal técnico do contrato / Coordenadoria de Tecnologia da Informação e Comunicação (CTIC) de Suape.

## Boas Práticas para Sistemas Consumidores

- Mantenha a dependência `gsap` atualizada no `package.json` do seu sistema.
- Nunca versione chaves de API, tokens ou arquivos `.env` ao integrar este kit.
