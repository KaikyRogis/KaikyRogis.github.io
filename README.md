# Kaiky Rogis

Site pessoal de Kaiky Rogis: um pôster ilustrado que se mexe, com os projetos, as competências e a trajetória.

![Prévia do site de Kaiky Rogis](./public/portfolio-preview.webp)

## Site

[kaikyrogis.github.io](https://kaikyrogis.github.io) · [English version](https://kaikyrogis.github.io/en/)

## Destaques

- retrato em desenho, com um rascunho a caneta revelado pelo ponteiro ou pelo botão;
- projetos em painéis de cor cheia que travam na tela e são cobertos pelo próximo, cada um com sua ficha;
- adesivos que podem ser arrastados;
- competências destacadas por nível de contato real;
- versões em português e inglês, navegação por teclado e movimento reduzido;
- publicação automática no GitHub Pages e monitoramento diário.

## Arquitetura

```text
app/
├── components/   # seções e peças de interface
├── content/      # textos em PT/EN, projetos, competências e contatos
├── hooks/        # foco do diálogo e revelação do rascunho
├── styles/       # tokens e um arquivo de estilo por seção
├── layout.tsx    # SEO, metadados e dados estruturados
└── page.tsx      # versão em português (a inglesa fica em en/)
```

O site usa exportação estática do Next.js para o GitHub Pages. A integração mínima com Vinext/Cloudflare é mantida exclusivamente para a cópia privada de revisão.

## Desenvolvimento

Requer Node.js 22 ou superior.

```bash
npm install
npm run dev
```

## Qualidade

```bash
npm run typecheck
npm run lint
npm run format:check
npm run build
npm run check:links
npm run monitor
```

O build estático é gerado em `out/`.

## Validação local

```bash
npm ci
npm run quality
npm run build:sites
npm audit --omit=dev
npm run test:visual
npm run capture:qa
```

## Currículo

O PDF é gerado no build por `npm run resume`: o tempo na Stage Sistemas é calculado na hora e escrito sobre `resume/curriculo-base.pdf`. O deploy roda também todo dia 1º para manter esse tempo certo.

## Licença e conteúdo

O código-fonte é disponibilizado sob a [licença MIT](./LICENSE). Textos autorais, currículo, retrato e demais imagens pessoais permanecem protegidos conforme a [licença de conteúdo](./CONTENT-LICENSE.md).
