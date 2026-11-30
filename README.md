# McQuilter Recipes

Diabetic-friendly, high-protein, lower-sugar recipes. Static Next.js site, no backend.

Live site (after GitHub Pages is enabled): https://mcquilter.github.io/recipes/

## Local development

```bash
npm ci
npm run dev
```

## Build (static export)

```bash
npm run build
# output in ./out
```

## Deploy

Pushes to `main` deploy automatically via `.github/workflows/pages.yml`
(Next.js build, then GitHub Pages). The workflow builds with
`RECIPES_BASE_PATH=/recipes` because project Pages serves the site at
`/recipes/`, not at `/`.

If the site is not live yet, enable Pages in the repo:
Settings → Pages → Build and deployment → Source: GitHub Actions.

## Adding a recipe

Add an entry to `lib/recipes.ts` (slug, nutrition, ingredients, steps).
The home page and the `/recipes/[slug]/` page are generated from it —
no other files need to change.

Nutrition figures are estimates, not medical advice.
