# entre-margens

Portal editorial da **Compadre Boinas**, feito em Astro (PT, EN, DE, NL, ES).

- Publicacao: Cloudflare Pages (projeto `entre-margens`)
- Site: https://entre-margens.pages.dev
- Codigo: https://github.com/Blogs-Do-Compadre-Boinas/entre-margens

## Desenvolvimento

```
npm install
npm run dev
```

## Build

```
npm run build
```

## Publicar

```
.\publicar.ps1
```

O script faz `npm run build` e `wrangler pages deploy dist --project-name=entre-margens`.