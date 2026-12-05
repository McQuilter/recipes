# McQuilter Recipes

Diabetic-friendly, high-protein, lower-sugar recipes. Static Next.js site, no backend.

244 recipes: 4 cheesecakes, 25 paleo/keto mains, and 215 more across French, Italian, Indian, Russian, Mexican, Japanese, Chinese, Thai/Korean/Vietnamese, and Mediterranean cuisines.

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

## Meal plan

`/shopping-list/` is a 7-day plan for 2 people, with a consolidated shopping list, built only from recipes in `lib/recipes.ts` and `lib/paleo.ts`. Dessert is one slice a night from a single cheesecake baked at the start of the week.

## Adding a recipe

Add an entry to `lib/recipes.ts` (slug, nutrition, ingredients, steps).
The home page and the `/recipes/[slug]/` page are generated from it —
no other files need to change.

Nutrition figures are estimates, not medical advice.
