import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { recipes, getRecipe } from "../../../lib/recipes";

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const recipe = getRecipe(params.slug);
  if (!recipe) return { title: "Recipe not found — McQuilter Recipes" };
  return {
    title: `${recipe.title} — McQuilter Recipes`,
    description: `${recipe.description} ${recipe.proteinGrams}g protein, ${recipe.netCarbsGrams}g net carbs per serving.`,
  };
}

export function generateStaticParams() {
  return recipes.map((r) => ({ slug: r.slug }));
}

export default function RecipePage({ params }: { params: { slug: string } }) {
  const recipe = getRecipe(params.slug);
  if (!recipe) notFound();

  return (
    <>
      <p><Link href="/">&larr; All recipes</Link></p>
      <h1>{recipe.title}</h1>
      <p className="lede">{recipe.description}</p>
      <p>
        {recipe.tags.map((t) => (
          <span className="tag" key={t}>{t}</span>
        ))}
      </p>
      <div className="nutrition">
        <div><strong>{recipe.calories}</strong><span>calories / serving</span></div>
        <div><strong>{recipe.proteinGrams}g</strong><span>protein</span></div>
        <div><strong>{recipe.netCarbsGrams}g</strong><span>net carbs</span></div>
        <div><strong>{recipe.sugarGrams}g</strong><span>sugar</span></div>
        <div><strong>{recipe.fatGrams}g</strong><span>fat</span></div>
        <div><strong>{recipe.fiberGrams}g</strong><span>fiber</span></div>
      </div>
      <p>
        <small>
          {recipe.servings} servings · {recipe.prepMinutes} min prep
          {recipe.cookMinutes > 0 ? ` · ${recipe.cookMinutes} min ${recipe.crust.length > 0 ? "bake" : "cook"}` : ""}
          {recipe.chill && recipe.chill !== "Serve right away" ? ` · ${recipe.chill}` : ""}
        </small>
      </p>
      <p><small>Nutrition is an estimate per serving, not medical advice.</small></p>

      <h2>Ingredients</h2>
      {recipe.crust.length > 0 ? (
        <>
          <h3>Crust</h3>
          <ul>
            {recipe.crust.map((i) => (<li key={i}>{i}</li>))}
          </ul>
          <h3>Filling</h3>
        </>
      ) : null}
      <ul>
        {recipe.filling.map((i) => (<li key={i}>{i}</li>))}
      </ul>
      {recipe.topping ? (
        <>
          <h3>Topping</h3>
          <ul>
            {recipe.topping.map((i) => (<li key={i}>{i}</li>))}
          </ul>
        </>
      ) : null}

      <h2>Method</h2>
      {recipe.crust.length > 0 ? (<p><small>Bake at 325F in a 9-inch springform pan. Chill at least 4 hours, overnight is best.</small></p>) : null}
      <ol>
        {recipe.steps.map((s, idx) => (<li key={idx}>{s}</li>))}
      </ol>

      {recipe.tips.length > 0 ? (
        <>
          <h2>Tips</h2>
          <ul>
            {recipe.tips.map((t, idx) => (<li key={idx}>{t}</li>))}
          </ul>
        </>
      ) : null}

      <p><Link className="btn secondary" href="/">&larr; Back to all recipes</Link></p>
    </>
  );
}
