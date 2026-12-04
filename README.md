# Portfólio · Rafaela Sousa Costa

Meu portfólio pessoal, no estilo "zine" com paleta napolitana (chocolate, baunilha e morango).

## Stack

- [Astro](https://astro.build) (site estático, quase zero JavaScript)
- TypeScript para os dados e CSS puro com variáveis
- [Playwright](https://playwright.dev) para testes de ponta a ponta
- GitHub Actions para CI e Vercel para deploy

## Como rodar

```bash
npm install
npm run dev      # desenvolvimento em http://localhost:4321
npm run build    # gera o site em dist/
npm test         # roda os testes E2E (precisa de: npx playwright install chromium)
```

## Como atualizar o conteúdo

Todo o texto do site fica em `src/data/content.ts`. Para trocar a foto, coloque o arquivo em `public/foto.jpg` e use `photo: '/foto.jpg'`. Os certificados ficam em `public/certificados/`; atualize a lista `certificates` nesse mesmo arquivo ao adicionar ou remover documentos.

## Estrutura

```
src/
  data/content.ts    # conteúdo (trajetória, conquistas, projetos...)
  pages/index.astro  # página única
  styles/global.css  # identidade visual (variáveis de cor e tipografia)
tests/home.spec.ts   # testes E2E
.github/workflows/   # CI
```

## Deploy

Conecte o repositório na Vercel. Ela detecta o Astro automaticamente.
