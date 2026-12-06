"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { Recipe } from "../lib/recipes";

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
  { label: "Cheesecakes and paleo / keto mains", tags: ["Cheesecake", "Paleo", "Keto"] },
];

const proteinKeywords: { label: string; words: string[] }[] = [
  { label: "Beef", words: ["beef", "steak", "ribeye", "flank", "chuck", "venison"] },
  { label: "Chicken", words: ["chicken"] },
  { label: "Pork", words: ["pork", "bacon", "sausage", "ham", "chorizo"] },
  { label: "Fish", words: ["salmon", "cod", "fish", "tuna", "mackerel", "sardine", "trout"] },
  { label: "Seafood", words: ["shrimp", "prawn", "scallop", "mussel", "crab", "seafood"] },
  { label: "Lamb", words: ["lamb"] },
  { label: "Turkey", words: ["turkey"] },
  { label: "Duck", words: ["duck"] },
  { label: "Eggs", words: ["egg"] },
  { label: "Vegetarian", words: ["paneer", "tofu", "eggplant", "mushroom"] },
];

function cuisineOf(r: Recipe): string {
  for (const g of cuisineGroups) {
    if (r.tags.some((t) => g.tags.includes(t))) return g.label;
  }
  return "Other";
}

function proteinOf(r: Recipe): string {
  // Tags first, they are the most reliable when present.
  const tagProteins = ["Beef", "Chicken", "Pork", "Fish", "Seafood", "Lamb", "Turkey", "Venison", "Shrimp", "Duck"];
  for (const t of r.tags) {
    if (tagProteins.includes(t)) return t === "Shrimp" ? "Seafood" : t;
    if (t === "Vegetarian") return "Vegetarian";
    if (t === "Eggs" || t === "Egg") return "Eggs";
  }
  // Otherwise infer from the title and ingredients, which always name the meat.
  const text = `${r.title} ${r.filling.join(" ")}`.toLowerCase();
  for (const p of proteinKeywords) {
    if (p.words.some((w) => text.includes(w))) return p.label;
  }
  if (r.tags.includes("Vegetarian")) return "Vegetarian";
  return "Other";
}

function courseOf(r: Recipe): string {
  if (r.tags.includes("Cheesecake") || r.title.toLowerCase().includes("cheesecake")) return "Dessert";
  if (r.tags.includes("Breakfast")) return "Breakfast";
  if (r.tags.includes("Lunch")) return "Lunch";
  if (r.tags.includes("Soup")) return "Soup";
  if (r.tags.includes("Salad")) return "Salad";
  if (r.tags.includes("Dinner")) return "Dinner";
  const text = `${r.title} ${r.description}`.toLowerCase();
  if (text.includes("soup")) return "Soup";
  if (text.includes("salad")) return "Salad";
  if (text.includes("breakfast") || text.includes("egg") && text.includes("morning")) return "Breakfast";
  return "Dinner";
}

export default function RecipeFilters({ recipes }: { recipes: Recipe[] }) {
  const [cuisine, setCuisine] = useState("All");
  const [protein, setProtein] = useState("All");
  const [course, setCourse] = useState("All");
  const [maxCarbs, setMaxCarbs] = useState("All");
  const [minProtein, setMinProtein] = useState("All");
  const [sort, setSort] = useState("protein-desc");
  const [search, setSearch] = useState("");

  const counts = useMemo(() => {
    const c = new Map<string, number>();
    for (const r of recipes) c.set(cuisineOf(r), (c.get(cuisineOf(r)) ?? 0) + 1);
    return c;
  }, [recipes]);

  const proteinOptions = useMemo(() => {
    const s = new Set(recipes.map(proteinOf));
    return ["All", ...Array.from(s).sort()];
  }, [recipes]);

  const courseOptions = useMemo(() => {
    const s = new Set(recipes.map(courseOf));
    return ["All", ...Array.from(s).sort()];
  }, [recipes]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    let list = recipes.filter((r) => {
      if (cuisine !== "All" && cuisineOf(r) !== cuisine) return false;
      if (protein !== "All" && proteinOf(r) !== protein) return false;
      if (course !== "All" && courseOf(r) !== course) return false;
      if (maxCarbs !== "All" && r.netCarbsGrams > Number(maxCarbs)) return false;
      if (minProtein !== "All" && r.proteinGrams < Number(minProtein)) return false;
      if (q && !`${r.title} ${r.description} ${r.tags.join(" ")}`.toLowerCase().includes(q)) return false;
      return true;
    });
    list = [...list].sort((a, b) => {
      if (sort === "protein-desc") return b.proteinGrams - a.proteinGrams;
      if (sort === "carbs-asc") return a.netCarbsGrams - b.netCarbsGrams;
      if (sort === "calories-asc") return a.calories - b.calories;
      if (sort === "name-asc") return a.title.localeCompare(b.title);
      return 0;
    });
    return list;
  }, [recipes, cuisine, protein, course, maxCarbs, minProtein, sort, search]);

  const clearAll = () => {
    setCuisine("All");
    setProtein("All");
    setCourse("All");
    setMaxCarbs("All");
    setMinProtein("All");
    setSort("protein-desc");
    setSearch("");
  };

  return (
    <>
      <div className="card filters">
        <h3>Narrow it down</h3>
        <p aria-live="polite">
          <small>
            Showing {filtered.length} of {recipes.length} recipes. Pick from
            the dropdowns, or type to search. Filters combine, so French +
            Chicken + under 5g net carbs works.
          </small>
        </p>
        <div className="controls">
          <div>
            <label htmlFor="cuisine">Cuisine</label>
            <select id="cuisine" value={cuisine} onChange={(e) => setCuisine(e.target.value)}>
              <option value="All">All cuisines ({recipes.length})</option>
              {cuisineGroups.map((g) => (
                <option key={g.label} value={g.label}>
                  {g.label} ({counts.get(g.label) ?? 0})
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="protein">Protein</label>
            <select id="protein" value={protein} onChange={(e) => setProtein(e.target.value)}>
              {proteinOptions.map((p) => (
                <option key={p} value={p}>{p === "All" ? "All proteins" : p}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="course">Course</label>
            <select id="course" value={course} onChange={(e) => setCourse(e.target.value)}>
              {courseOptions.map((c) => (
                <option key={c} value={c}>{c === "All" ? "All courses" : c}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="maxCarbs">Max net carbs</label>
            <select id="maxCarbs" value={maxCarbs} onChange={(e) => setMaxCarbs(e.target.value)}>
              <option value="All">Any carbs</option>
              <option value="3">3g or less</option>
              <option value="5">5g or less</option>
              <option value="8">8g or less</option>
              <option value="10">10g or less</option>
            </select>
          </div>
          <div>
            <label htmlFor="minProtein">At least this much protein</label>
            <select id="minProtein" value={minProtein} onChange={(e) => setMinProtein(e.target.value)}>
              <option value="All">Any protein</option>
              <option value="20">20g or more</option>
              <option value="30">30g or more</option>
              <option value="40">40g or more</option>
            </select>
          </div>
          <div>
            <label htmlFor="sort">Sort by</label>
            <select id="sort" value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value="protein-desc">Most protein first</option>
              <option value="carbs-asc">Fewest net carbs first</option>
              <option value="calories-asc">Fewest calories first</option>
              <option value="name-asc">Name A to Z</option>
            </select>
          </div>
          <div>
            <label htmlFor="search">Search</label>
            <input
              id="search"
              type="search"
              placeholder="e.g. salmon, curry, chocolate"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>
        <p>
          <button className="secondary" onClick={clearAll}>Clear all filters</button>
        </p>
      </div>

      {filtered.length === 0 ? (
        <div className="card">
          <p>No recipes match those filters. Try widening the carbs, or clearing the protein or cuisine.</p>
          <p><button className="secondary" onClick={clearAll}>Clear all filters</button></p>
        </div>
      ) : (
        <div className="grid">
          {filtered.map((r) => (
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
                  {r.servings} servings · {r.prepMinutes} min prep
                  {r.cookMinutes > 0 ? ` · ${r.cookMinutes} min ${r.crust.length > 0 ? "bake" : "cook"}` : ""}
                  {r.chill && r.chill !== "Serve right away" ? ` · ${r.chill}` : ""}
                </small>
              </p>
              <p>
                <span className="tag">{cuisineOf(r)}</span>
                <span className="tag">{proteinOf(r)}</span>
                <span className="tag">{courseOf(r)}</span>
                {r.tags
                  .filter((t) => t !== cuisineOf(r) && t !== proteinOf(r) && t !== courseOf(r))
                  .map((t) => (
                    <span className="tag" key={t}>{t}</span>
                  ))}
              </p>
              <Link className="btn" href={`/recipes/${r.slug}/`}>View recipe</Link>
            </article>
          ))}
        </div>
      )}
    </>
  );
}
