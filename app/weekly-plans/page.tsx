import Link from "next/link";
import { weeks } from "../../lib/weeks";
import { getRecipe } from "../../lib/recipes";

export default function WeeklyPlans() {
  return (
    <>
      <p><Link href="/">&larr; All recipes</Link></p>
      <h1>52 weeks of meal plans</h1>
      <p className="lede">
        A whole year, one week at a time. Every week is 7 days, breakfast,
        lunch, and dinner for 2 people, plus one slice of cheesecake a
        night. Themes cycle through French, Italian, Indian, Mexican,
        Japanese, Chinese, Thai / Korean / Vietnamese, Mediterranean,
        Russian, and Paleo / Keto, so each theme comes back about every
        10 weeks with different recipes.
      </p>
      <div className="callout">
        Dessert is one cheesecake per week, baked at the start of the
        week. It makes 8 slices, one a night, with a spare. The flavour
        rotates through all 6 cheesecakes across the year.
        Each week page has its own tickable shopping list, made from
        that week&apos;s recipes.
      </div>
      <p><small>Each day is roughly 1,400 to 1,700 calories, 110 to 140g protein, and under 30g net carbs before dessert. Estimates, not medical advice.</small></p>
      <div className="grid">
        {weeks.map((w) => {
          const dessert = getRecipe(w.dessert);
          return (
            <article className="card" key={w.week}>
              <h3>
                <Link href={`/weekly-plans/${w.week}/`}>{w.title}</Link>
              </h3>
              <p>
                Theme: {w.theme}
                <br />
                Dessert this week: {dessert ? dessert.title : w.dessert}
                <br />
                <small>
                  Monday: {getRecipe(w.days[0].dinner)?.title ?? w.days[0].dinner}
                </small>
              </p>
              <Link className="btn" href={`/weekly-plans/${w.week}/`}>See week {w.week}</Link>
            </article>
          );
        })}
      </div>
      <p><Link className="btn secondary" href="/">&larr; Back to all recipes</Link></p>
    </>
  );
}
