import Link from "next/link";
import { notFound } from "next/navigation";
import { weeks, getWeek } from "../../../lib/weeks";
import { getRecipe } from "../../../lib/recipes";

export function generateStaticParams() {
  return weeks.map((w) => ({ week: String(w.week) }));
}

export default function WeekPage({ params }: { params: { week: string } }) {
  const week = getWeek(Number(params.week));
  if (!week) notFound();

  const dessert = getRecipe(week.dessert);

  // Shopping list: every ingredient from every unique recipe in the week,
  // deduplicated by exact text, sorted. Quantities are as listed in each
  // recipe (serves 2, unless the recipe says otherwise), so if two recipes
  // both call for 1 lb chicken, buy 2 lb total.
  const seen = new Set<string>();
  const ingredients: string[] = [];
  const addRecipe = (slug: string) => {
    const r = getRecipe(slug);
    if (!r) return;
    for (const item of [...(r.crust ?? []), ...r.filling, ...(r.topping ?? [])]) {
      if (!seen.has(item)) {
        seen.add(item);
        ingredients.push(item);
      }
    }
  };
  for (const d of week.days) {
    addRecipe(d.breakfast);
    addRecipe(d.lunch);
    addRecipe(d.dinner);
  }
  addRecipe(week.dessert);
  ingredients.sort((a, b) => a.localeCompare(b));

  const dayTotals = (day: { breakfast: string; lunch: string; dinner: string; dessert: string }) => {
    const rs = [day.breakfast, day.lunch, day.dinner, day.dessert].map(getRecipe).filter(Boolean);
    return {
      protein: rs.reduce((n, r) => n + (r?.proteinGrams ?? 0), 0),
      carbs: rs.reduce((n, r) => n + (r?.netCarbsGrams ?? 0), 0),
      calories: rs.reduce((n, r) => n + (r?.calories ?? 0), 0),
    };
  };

  return (
    <>
      <p><Link href="/weekly-plans/">&larr; All 52 weeks</Link></p>
      <h1>{week.title}</h1>
      <p className="lede">
        Theme: {week.theme}. Breakfast, lunch, and dinner for 2 people,
        every day, plus one slice of {dessert ? dessert.title : "cheesecake"} a night.
      </p>
      <p>
        {week.week > 1 ? (<Link className="btn secondary" href={`/weekly-plans/${week.week - 1}/`}>&larr; Week {week.week - 1}</Link>) : null}
        {week.week < 52 ? (<Link className="btn secondary" href={`/weekly-plans/${week.week + 1}/`}>Week {week.week + 1} &rarr;</Link>) : null}
      </p>

      {week.days.map((d) => {
        const breakfast = getRecipe(d.breakfast);
        const lunch = getRecipe(d.lunch);
        const dinner = getRecipe(d.dinner);
        const totals = dayTotals(d);
        return (
          <article className="card" key={d.day}>
            <h3>{d.day}</h3>
            <p>
              <strong>Breakfast:</strong>{" "}
              {breakfast ? (<Link href={`/recipes/${breakfast.slug}/`}>{breakfast.title}</Link>) : d.breakfast}
              <br />
              <strong>Lunch:</strong>{" "}
              {lunch ? (<Link href={`/recipes/${lunch.slug}/`}>{lunch.title}</Link>) : d.lunch}
              <br />
              <strong>Dinner:</strong>{" "}
              {dinner ? (<Link href={`/recipes/${dinner.slug}/`}>{dinner.title}</Link>) : d.dinner}
              <br />
              <strong>Dessert:</strong>{" "}
              {dessert ? (<Link href={`/recipes/${dessert.slug}/`}>{dessert.title}</Link>) : d.dessert}
              , one slice
              <br />
              <small>
                Day total: about {totals.protein}g protein · {totals.carbs}g net carbs · {totals.calories} cal
              </small>
            </p>
          </article>
        );
      })}

      <h2>Shopping list for this week</h2>
      <p>
        <small>
          {ingredients.length} different ingredients, from this week&apos;s
          recipes. Tick them off as you shop. Quantities are as listed in
          each recipe, so if two recipes both call for the same thing,
          add them together. Buy greens twice if you can, a midweek
          top-up keeps the second half of the week fresh.
        </small>
      </p>
      <ul className="checklist">
        {ingredients.map((item) => (
          <li key={item}>
            <label>
              <input type="checkbox" /> {item}
            </label>
          </li>
        ))}
      </ul>
      <p><Link className="btn secondary" href="/weekly-plans/">&larr; Back to all 52 weeks</Link></p>
    </>
  );
}
