import Link from "next/link";
import { recipes } from "../lib/recipes";

const cuisineGroups: { label: string; tags: string[] }[] = [
  { label: "French", tags: ["French"] },
  { label: "Italian", tags: ["Italian"] },
  { label: "Indian", tags: ["Indian"] },
  { label: "Russian / Eastern European", tags: ["Russian", "Eastern European"] },
  { label: "Mexican", tags: ["Mexican"] },
  { label: "Japanese", tags: ["Japanese"] },
  { label: "Chinese / Asian", tags: ["Chinese", "Asian"] },
  { label: "Thai / Korean / Vietnamese", tags: ["Thai", "Korean", "Vietnamese"] },
  { label: "Mediterranean / Greek / Middle Eastern", tags: ["Mediterranean", "Greek", "Middle Eastern"] },
];

function countCuisine(tags: string[]): number {
  const slugs = new Set(recipes.filter((r) => r.tags.some((t) => tags.includes(t))).map((r) => r.slug));
  return slugs.size;
}

export default function Home() {
  return (
    <>
      <h1>Diabetic-friendly recipes, higher in protein, lower in sugar</h1>
      <p className="lede">
        {recipes.length} recipes, from 4 protein cheesecakes and 25 paleo /
        keto mains to French, Italian, Indian, Russian, Mexican, Japanese,
        Chinese, Thai, Korean, Vietnamese, and Mediterranean dishes, all
        adapted the same way. Meat and leafy greens first, sugar and grains
        last. The cheesecakes swap most of the sugar and regular crust for
        protein and fiber, and the mains are built the same way: a big
        portion of meat or fish, a big pile of greens, healthy fat, and
        almost no carbs.
      </p>
      <div className="card">
        <h3>Recipes by cuisine</h3>
        <p>
          <small>
            Counts are computed from the recipes on this page, so they stay
            right as recipes are added.
          </small>
        </p>
        <ul>
          {cuisineGroups.map((g) => (
            <li key={g.label}>
              {g.label}: {countCuisine(g.tags)}
            </li>
          ))}
          <li>Cheesecakes and paleo / keto mains: {recipes.length - cuisineGroups.reduce((n, g) => n + countCuisine(g.tags), 0)}</li>
        </ul>
      </div>
      <p><Link className="btn" href="/shopping-list/">One week, one shopping list</Link></p>
      <div className="callout">
        Blend the cottage cheese first, on its own, until totally smooth.
        That is what makes these taste like real cheesecake, not cottage cheese.
        Do not overbake — the jiggle sets up as it chills.
      </div>
      <div className="grid">
        {recipes.map((r) => (
          <article className="card" key={r.slug}>
            <h3>
              <Link href={`/recipes/${r.slug}/`}>{r.title}</Link>
            </h3>
            <p>{r.description}</p>
            <p>
              <strong>{r.proteinGrams}g protein</strong> · {r.netCarbsGrams}g net carbs ·{" "}
              {r.sugarGrams}g sugar · {r.calories} cal
              <br />
              <small>
                {r.servings} servings · {r.prepMinutes} min prep · {r.cookMinutes} min bake · chill {r.chill}
              </small>
            </p>
            <p>
              {r.tags.map((t) => (
                <span className="tag" key={t}>{t}</span>
              ))}
            </p>
            <Link className="btn" href={`/recipes/${r.slug}/`}>View recipe</Link>
          </article>
        ))}
      </div>
      <h2>Complete meal ideas</h2>
      <p>Three full days, built from the recipes above. Each day is roughly 1,400 to 1,700 calories, 110 to 140g protein, and under 30g net carbs, before the cheesecake slice.</p>
      <div className="card">
        <h3>Day 1 — Steak day</h3>
        <p><strong>Breakfast:</strong> Steak and Eggs with Sauteed Spinach and Mushrooms, plus coffee with cream.<br />
        <strong>Lunch:</strong> Grilled Chicken Caesar, No Croutons.<br />
        <strong>Dinner:</strong> Ribeye with Creamed Spinach and Garlic Butter Mushrooms.<br />
        <strong>Dessert:</strong> Classic Vanilla Protein Cheesecake, one slice.</p>
      </div>
      <div className="card">
        <h3>Day 2 — Seafood and pork day</h3>
        <p><strong>Breakfast:</strong> Smoked Salmon, Spinach and Soft Eggs.<br />
        <strong>Lunch:</strong> Seared Salmon over Garlicky Swiss Chard.<br />
        <strong>Dinner:</strong> Garlic Butter Shrimp with Sauteed Kale and Lemon, with a side arugula salad.<br />
        <strong>Dessert:</strong> Lemon Blueberry Protein Cheesecake, one slice.</p>
      </div>
      <div className="card">
        <h3>Day 3 — Slow and hearty day</h3>
        <p><strong>Breakfast:</strong> Bacon, Egg and Kale Skillet with Avocado.<br />
        <strong>Lunch:</strong> Taco Lettuce Wraps with Ground Beef.<br />
        <strong>Dinner:</strong> Slow-Cooker Pot Roast with Collard Greens.<br />
        <strong>Dessert:</strong> Pumpkin Spice Protein Cheesecake, one slice.</p>
      </div>
      <div className="card">
        <h3>Day 4 — Chicken and lamb day</h3>
        <p><strong>Breakfast:</strong> Sausage and Collard Greens Hash with a fried egg.<br />
        <strong>Lunch:</strong> Chicken Caesar Collard Wraps.<br />
        <strong>Dinner:</strong> Lamb Chops with Mint Chimichurri and Massaged Kale.<br />
        <strong>Dessert:</strong> Chocolate Peanut Butter Protein Cheesecake, one slice.</p>
      </div>
      <h2>How to add a recipe</h2>
      <p>
        Add an entry to <code>lib/recipes.ts</code>. The home page and the
        recipe page are generated from it — no other files need to change.
      </p>
    </>
  );
}
