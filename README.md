# FamilyList — Landing page demo

Landing page de demonstração do [FamilyList](https://github.com/JennerJr/family-list), feita com **Next.js 15 (App Router) + Tailwind CSS v4**, usando a identidade visual *Terracota & Sálvia* do app.

Inclui uma **demo interativa** da lista de compras com o botão **⚡ Simular familiar**, igual ao app.

## Rodar localmente

```bash
npm install
npm run dev   # http://localhost:3000
```

## Deploy no Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2FJennerJr%2Ffamilylist-landing&project-name=familylist-landing)

1. Clique no botão acima (ou em **vercel.com/new → Import Git Repository → `JennerJr/familylist-landing`**).
2. O Vercel detecta Next.js automaticamente — não precisa configurar nada.
3. A cada `git push` na `main`, um novo deploy é feito; PRs ganham *preview deployments*.

### Variáveis de ambiente (opcionais)

| Variável | Uso | Padrão |
| --- | --- | --- |
| `NEXT_PUBLIC_APP_URL` | Link dos botões “Começar grátis” (ex.: versão web do app) | `#demo` |
| `NEXT_PUBLIC_ANDROID_URL` | Link da Google Play | página `com.dots.familyList` |
| `NEXT_PUBLIC_SITE_URL` | URL canônica para SEO/Open Graph | `https://familylist-landing.vercel.app` |

## Usar como modelo para outros sites

- Cores e fontes: `app/globals.css` (bloco `@theme`) e `app/layout.tsx`.
- Conteúdo (listas, passos, FAQ): constantes no topo de `app/page.tsx`.
- Imagem principal: `public/hero.jpg`; logo: `public/logo.svg` e `app/icon.svg`.
