import Link from "next/link";
import { recipes, getRecipe } from "../lib/recipes";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
import RecipeFilters from "../components/RecipeFilters";

const cuisineGroups: { label: string; tags: string[]; accent: string; blurb: string }[] = [
  { label: "French", tags: ["French"], accent: "#a34a28", blurb: "Coq au vin, duck confit, bouillabaisse" },
  { label: "Italian", tags: ["Italian"], accent: "#7c2d12", blurb: "Zucchini lasagna, chicken piccata, tiramisu cheesecake" },
  { label: "Indian", tags: ["Indian"], accent: "#b7791f", blurb: "Tandoori chicken, egg curry, butter chicken" },
  { label: "Russian / Eastern European", tags: ["Russian", "Eastern European"], accent: "#5b6b4f", blurb: "Beef stroganoff, borscht, salmon with dill" },
  { label: "Mexican", tags: ["Mexican"], accent: "#c05621", blurb: "Taco lettuce wraps, huevos rancheros, carnitas" },
  { label: "Japanese", tags: ["Japanese"], accent: "#8a4b6e", blurb: "Miso salmon, tamagoyaki, yakitori" },
  { label: "Chinese / Asian", tags: ["Chinese", "Asian"], accent: "#9c4221", blurb: "Egg drop soup, sesame salmon, stir-fries" },
  { label: "Thai / Korean / Vietnamese", tags: ["Thai", "Korean", "Vietnamese"], accent: "#276749", blurb: "Green curry, pho, Korean BBQ lettuce wraps" },
  { label: "Mediterranean / Greek / Middle Eastern", tags: ["Mediterranean", "Greek", "Middle Eastern"], accent: "#2c5282", blurb: "Shakshuka, Greek salad, lemon oregano salmon" },
];

function countCuisine(tags: string[]): number {
  const slugs = new Set(recipes.filter((r) => r.tags.some((t) => tags.includes(t))).map((r) => r.slug));
  return slugs.size;
}

function firstCuisineRecipe(tags: string[]) {
  return recipes.find((r) => r.tags.some((t) => tags.includes(t)));
}


const gallery = [
  { slug: "french-coq-au-vin", image: "/coq-au-vin.jpg", alt: "Coq au vin, braised chicken in red wine sauce with mushrooms and pearl onions" },
  { slug: "italian-chicken-piccata", image: "/chicken-piccata.jpg", alt: "Chicken piccata with lemon caper sauce over zucchini noodles and greens" },
  { slug: "indian-tandoori-chicken", image: "/tandoori-chicken.jpg", alt: "Tandoori chicken with lemon, cilantro, and cucumber" },
  { slug: "mexican-carnitas-lettuce-wraps", image: "/carnitas.jpg", alt: "Carnitas in lettuce wraps with avocado, lime, and cilantro" },
];

const featured = [
  { slug: "classic-vanilla-protein-cheesecake", image: "/cheesecake.jpg", alt: "A slice of vanilla protein cheesecake with blueberries on a cream plate" },
  { slug: "seared-salmon-garlicky-swiss-chard", image: "/salmon.jpg", alt: "Seared salmon over garlicky Swiss chard with lemon wedges" },
  { slug: "ribeye-creamed-spinach-mushrooms", image: "/hero.jpg", alt: "Sliced ribeye with creamed spinach, salmon, greens, and cheesecake on a table" },
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">McQuilter Recipes · Diabetic-friendly</p>
          <h1>Real food. Big protein. Almost no sugar.</h1>
          <p className="lede">
            {recipes.length} recipes, from 6 protein cheesecakes and 25 paleo /
            keto mains to French, Italian, Indian, Russian, Mexican, Japanese,
            Chinese, Thai, Korean, Vietnamese, and Mediterranean dishes, all
            adapted the same way. Meat and leafy greens first, sugar and grains
            last. The cheesecakes swap most of the sugar and regular crust for
            protein and fiber, and the mains are built the same way: a big
            portion of meat or fish, a big pile of greens, healthy fat, and
            almost no carbs.
          </p>
          <p className="hero-actions">
            <Link className="btn hero-btn" href="#recipes">Browse all {recipes.length} recipes</Link>
            <Link className="btn secondary hero-btn-secondary" href="/weekly-plans/">52 weeks of meal plans</Link>
          </p>
          <dl className="hero-stats">
            <div><dt>Recipes</dt><dd>{recipes.length}</dd></div>
            <div><dt>Cuisines</dt><dd>10</dd></div>
            <div><dt>Cheesecakes</dt><dd>6</dd></div>
            <div><dt>Weekly plans</dt><dd>52</dd></div>
          </dl>
        </div>
        <div className="hero-media">
          <img src={`${basePath}/hero.jpg`} alt="Seared salmon over greens, sliced ribeye with creamed spinach, a green salad, and a slice of berry cheesecake on a rustic table" width={1200} height={800} />
          <p className="hero-caption">Salmon, ribeye, greens, and a slice of cheesecake. That is the whole idea.</p>
        </div>
      </section>
      <div className="quilt-strip" aria-hidden="true">
        {Array.from({ length: 24 }).map((_, i) => <span key={i} />)}
      </div>

      <section aria-labelledby="cuisines-heading">
        <p className="section-eyebrow">10 cuisines</p>
        <h2 id="cuisines-heading">Cook around the world</h2>
        <p>Every cuisine, adapted the same way. No grains, no potatoes, no added sugar.</p>
        <div className="cuisine-grid">
          {cuisineGroups.map((g) => {
            const sample = firstCuisineRecipe(g.tags);
            return (
              <article className="cuisine-tile" key={g.label} style={{ "--tile": g.accent } as React.CSSProperties}>
                <div className="tile-head">
                  <p className="cuisine-count">{countCuisine(g.tags)} recipes</p>
                  <div className="patchwork" aria-hidden="true"><span /><span /><span /><span /></div>
                </div>
                <h3>{g.label}</h3>
                <p>{g.blurb}</p>
                {sample ? (
                  <p><small>Try: <Link href={`/recipes/${sample.slug}/`}>{sample.title}</Link></small></p>
                ) : null}
              </article>
            );
          })}
          <article className="cuisine-tile" style={{ "--tile": "#a34a28" } as React.CSSProperties}>
            <div className="tile-head">
              <p className="cuisine-count">{recipes.length - cuisineGroups.reduce((n, g) => n + countCuisine(g.tags), 0)} recipes</p>
              <div className="patchwork" aria-hidden="true"><span /><span /><span /><span /></div>
            </div>
            <h3>Cheesecakes and paleo / keto mains</h3>
            <p>Where it all started. Steak, salmon, and six cheesecakes.</p>
            <p><small>Try: <Link href="/recipes/classic-vanilla-protein-cheesecake/">Classic Vanilla Protein Cheesecake</Link></small></p>
          </article>
        </div>
      </section>

      <section aria-labelledby="featured-heading">
        <p className="section-eyebrow">Our favourites</p>
        <h2 id="featured-heading">Start with these three</h2>
        <p>The three dishes that explain the whole site.</p>
        <div className="featured-grid">
          {featured.map((f) => {
            const r = getRecipe(f.slug);
            if (!r) return null;
            return (
              <article className="card featured-card" key={f.slug}>
                <Link href={`/recipes/${r.slug}/`} className="featured-image" aria-label={r.title}>
                  <img src={`${basePath}${f.image}`} alt={f.alt} width={800} height={533} loading="lazy" />
                </Link>
                <h3>
                  <Link href={`/recipes/${r.slug}/`}>{r.title}</Link>
                </h3>
                <p>{r.description}</p>
                <p>
                  <strong>{r.proteinGrams}g protein</strong> · {r.netCarbsGrams}g net carbs · {r.calories} cal
                </p>
                <Link className="btn" href={`/recipes/${r.slug}/`}>View recipe</Link>
              </article>
            );
          })}
        </div>
      </section>

      <section aria-labelledby="gallery-heading">
        <p className="section-eyebrow">From the table</p>
        <h2 id="gallery-heading">Four dishes, four cuisines</h2>
        <p>Same rules, different flavours. Click any photo for the full recipe.</p>
        <div className="gallery-grid">
          {gallery.map((f) => {
            const r = getRecipe(f.slug);
            if (!r) return null;
            return (
              <article className="card gallery-card" key={f.slug}>
                <Link href={`/recipes/${r.slug}/`} aria-label={r.title}>
                  <img src={`${basePath}${f.image}`} alt={f.alt} width={800} height={533} loading="lazy" />
                </Link>
                <h3>
                  <Link href={`/recipes/${r.slug}/`}>{r.title}</Link>
                </h3>
                <p>
                  <span className="protein-badge">{r.proteinGrams}g protein</span> {r.netCarbsGrams}g net carbs · {r.calories} cal
                </p>
                <Link className="btn" href={`/recipes/${r.slug}/`}>View recipe</Link>
              </article>
            );
          })}
        </div>
      </section>

      <section aria-labelledby="how-heading">
        <p className="section-eyebrow">The method</p>
        <h2 id="how-heading">How every recipe works</h2>
        <div className="how-grid">
          <article className="card"><h3>1 · Meat and fish first</h3><p>A big portion of meat or fish. That is where the protein comes from, and what keeps you full.</p></article>
          <article className="card"><h3>2 · Greens piled high</h3><p>A big pile of leafy greens and vegetables, with healthy fat. Cauliflower rice, zucchini noodles, and lettuce wraps stand in for grains.</p></article>
          <article className="card"><h3>3 · Dessert, one slice</h3><p>Cheesecake made with cottage cheese, Greek yogurt, and protein powder, sweetened with allulose. One slice a night, not the whole cake.</p></article>
        </div>
      </section>

      <div className="callout">
        Blend the cottage cheese first, on its own, until totally smooth.
        That is what makes these taste like real cheesecake, not cottage cheese.
        Do not overbake — the jiggle sets up as it chills.
      </div>
      <p><Link className="btn" href="/shopping-list/">One week, one shopping list</Link> <Link className="btn secondary" href="/weekly-plans/">52 weeks of meal plans</Link></p>

      <div id="recipes">
        <RecipeFilters recipes={recipes} />
      </div>

      <h2>Complete meal ideas</h2>
      <p>Four full days, built from the recipes above. Each day is roughly 1,400 to 1,700 calories, 110 to 140g protein, and under 30g net carbs, before the cheesecake slice.</p>
      <div className="grid meal-grid">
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
      </div>
      <h2>How to add a recipe</h2>
      <p>
        Add an entry to <code>lib/recipes.ts</code> for a cheesecake,
        <code>lib/paleo.ts</code> for a paleo / keto main, or the matching
        file under <code>lib/cuisines/</code> for a world-cuisine dish.
        The home page, the recipe page, the filters, and the weekly
        plans are all generated from those files — no other files need
        to change.
      </p>
    </>
  );
}
