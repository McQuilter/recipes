import Link from "next/link";
import { weekPlan, shoppingList } from "../../lib/meal-plan";
import { getRecipe } from "../../lib/recipes";

export default function ShoppingList() {
  return (
    <>
      <p><Link href="/">&larr; All recipes</Link></p>
      <h1>One week, one shopping list</h1>
      <p className="lede">
        Seven days, for 2 people, built only from the recipes already on
        this site. Breakfast, lunch and dinner every day, plus one slice
        of cheesecake a night. No grains, no potatoes, no added sugar.
        Meat and leafy greens do the heavy lifting.
      </p>
      <div className="callout">
        Bake one cheesecake at the start of the week. It makes 8 slices,
        one a night, with a spare. This week it is Classic Vanilla.
        Next week, swap in Pumpkin Spice, Chocolate Peanut Butter, or
        Lemon Blueberry and keep the rest of the list the same.
        Pot roast and roast chicken serve 4, so those nights have
        leftovers for lunch the next day.
      </div>
      <p><small>Each day is roughly 1,400 to 1,700 calories, 110 to 140g protein, and under 30g net carbs before dessert. Estimates, not medical advice.</small></p>

      <h2>The week</h2>
      {weekPlan.map((d) => {
        const breakfast = getRecipe(d.breakfast);
        const lunch = getRecipe(d.lunch);
        const dinner = getRecipe(d.dinner);
        const dessert = getRecipe(d.dessert);
        return (
          <article className="card" key={d.day}>
            <h3>{d.day} — {d.title}</h3>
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
            </p>
          </article>
        );
      })}

      <h2>The shopping list</h2>
      <p>Tick things off as you shop. Pantry items say check before you shop, so you do not buy a second bottle of something you already have.</p>
      {shoppingList.map((g) => (
        <section key={g.group}>
          <h3>{g.group}</h3>
          <ul className="checklist">
            {g.items.map((item) => (
              <li key={item}>
                <label>
                  <input type="checkbox" /> {item}
                </label>
              </li>
            ))}
          </ul>
        </section>
      ))}

      <h2>How to shop it</h2>
      <ol>
        <li>Do the big meat and fish shop once, at the start of the week. Freeze the Saturday and Sunday meat if you shop on Monday.</li>
        <li>Buy greens twice if you can. Spinach and kale wilt fast. A midweek top-up of spinach, kale, and avocados keeps the second half of the week fresh.</li>
        <li>Cook the pot roast and the roast chicken early in the week. Their leftovers are the easiest lunches you will have.</li>
        <li>Bake the cheesecake first, before the week gets busy. It needs 4 hours to chill, overnight is best.</li>
      </ol>
      <p><Link className="btn secondary" href="/">&larr; Back to all recipes</Link></p>
    </>
  );
}
