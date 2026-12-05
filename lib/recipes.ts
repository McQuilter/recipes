import { paleoRecipes, paleoRecipes2 } from "./paleo";
import { frenchRecipes } from "./cuisines/french";
import { italianRecipes } from "./cuisines/italian";
import { indianRecipes } from "./cuisines/indian";
import { russianRecipes } from "./cuisines/russian";
import { mexicanRecipes } from "./cuisines/mexican";
import { japaneseRecipes } from "./cuisines/japanese";
import { chineseRecipes } from "./cuisines/chinese";
import { thaiRecipes } from "./cuisines/thai";
import { mediterraneanRecipes } from "./cuisines/mediterranean";

export type Recipe = {
  slug: string;
  title: string;
  description: string;
  servings: number;
  prepMinutes: number;
  cookMinutes: number;
  chill: string;
  calories: number;
  proteinGrams: number;
  netCarbsGrams: number;
  sugarGrams: number;
  fatGrams: number;
  fiberGrams: number;
  tags: string[];
  crust: string[];
  filling: string[];
  topping?: string[];
  steps: string[];
  tips: string[];
};

const cheesecakeRecipes: Recipe[] = [
  {
    slug: "classic-vanilla-protein-cheesecake",
    title: "Classic Vanilla Protein Cheesecake",
    description:
      "The one to start with. Creamy, vanilla-forward, and tastes like real cheesecake because the cottage cheese is blended completely smooth first.",
    servings: 8,
    prepMinutes: 20,
    cookMinutes: 40,
    chill: "4 hours, overnight is best",
    calories: 185,
    proteinGrams: 18,
    netCarbsGrams: 4,
    sugarGrams: 1,
    fatGrams: 11,
    fiberGrams: 1,
    tags: ["Diabetic friendly", "High protein", "Low sugar", "Gluten free crust"],
    crust: [
      "1 1/4 cups almond flour",
      "3 tbsp melted butter",
      "1 tbsp allulose or monk fruit erythritol blend",
      "1/2 tsp cinnamon",
      "Pinch of salt",
    ],
    filling: [
      "16 oz low-fat cream cheese, softened",
      "1 cup nonfat Greek yogurt",
      "1 cup low-fat cottage cheese, blended completely smooth",
      "3 large eggs",
      "1/3 cup vanilla protein powder",
      "2/3 cup allulose",
      "1 tbsp lemon juice",
      "1 tbsp vanilla extract",
      "Pinch of salt",
    ],
    steps: [
      "Heat the oven to 325F. Line a 9-inch springform pan with parchment on the bottom.",
      "Mix the crust ingredients, press firmly into the pan, and bake 8 minutes. Let it cool while you make the filling.",
      "Blend the cottage cheese on its own until totally smooth, with no curds left. This is what makes it taste like cheesecake.",
      "Beat the cream cheese until smooth, then add the blended cottage cheese, Greek yogurt, protein powder, allulose, lemon juice, vanilla, and salt. Beat until silky.",
      "Add the eggs one at a time, mixing just until combined. Do not overbeat once the eggs are in.",
      "Pour over the crust and bake 35 to 40 minutes, until the edges are set and the center just jiggles.",
      "Turn the oven off, crack the door, and cool in the oven for 1 hour. Then chill at least 4 hours before slicing.",
    ],
    tips: [
      "Do not overbake. The jiggle sets up as it chills.",
      "For an even lower-carb version, skip the crust and bake it crustless in a parchment-lined pan.",
      "Serve with a handful of berries and a spoonful of Greek yogurt.",
    ],
  },
  {
    slug: "chocolate-peanut-butter-protein-cheesecake",
    title: "Chocolate Peanut Butter Protein Cheesecake",
    description:
      "Rich chocolate with peanut butter, still high protein and low sugar. Use PB2 if you want the same flavor with less fat.",
    servings: 8,
    prepMinutes: 20,
    cookMinutes: 40,
    chill: "4 hours, overnight is best",
    calories: 210,
    proteinGrams: 20,
    netCarbsGrams: 5,
    sugarGrams: 1,
    fatGrams: 13,
    fiberGrams: 2,
    tags: ["Diabetic friendly", "High protein", "Low sugar", "Chocolate"],
    crust: [
      "1 1/4 cups almond flour",
      "3 tbsp melted butter",
      "1 tbsp allulose or monk fruit erythritol blend",
      "1 tbsp unsweetened cocoa powder",
      "Pinch of salt",
    ],
    filling: [
      "16 oz low-fat cream cheese, softened",
      "1 cup nonfat Greek yogurt",
      "1 cup low-fat cottage cheese, blended completely smooth",
      "3 large eggs",
      "1/3 cup chocolate protein powder",
      "1/3 cup unsweetened cocoa powder",
      "1/4 cup natural peanut butter, or 1/3 cup PB2 for lower fat",
      "2/3 cup allulose, plus 2 extra tbsp to balance the cocoa",
      "1 tbsp vanilla extract",
      "Pinch of salt",
    ],
    topping: [
      "Sugar-free chocolate, melted, for drizzling",
      "Chopped peanuts, optional",
    ],
    steps: [
      "Heat the oven to 325F. Line a 9-inch springform pan with parchment on the bottom.",
      "Mix the crust ingredients, press firmly into the pan, and bake 8 minutes.",
      "Blend the cottage cheese on its own until totally smooth.",
      "Beat the cream cheese until smooth, then add the blended cottage cheese, Greek yogurt, chocolate protein powder, cocoa, peanut butter, allulose, vanilla, and salt. Beat until silky.",
      "Add the eggs one at a time, mixing just until combined.",
      "Pour over the crust and bake 35 to 40 minutes, until the edges are set and the center just jiggles.",
      "Turn the oven off, crack the door, and cool in the oven for 1 hour. Chill at least 4 hours, then drizzle with melted sugar-free chocolate before serving.",
    ],
    tips: [
      "Cocoa needs a little extra sweetener. Taste the filling before adding the eggs and adjust if needed.",
      "PB2 keeps the flavor and cuts the fat. Natural peanut butter makes it richer.",
    ],
  },
  {
    slug: "pumpkin-spice-protein-cheesecake",
    title: "Pumpkin Spice Protein Cheesecake",
    description:
      "Fall in a slice. Pumpkin puree, warm spice, and the same high-protein base as the classic. A little softer in the center, so give it the full chill.",
    servings: 8,
    prepMinutes: 20,
    cookMinutes: 45,
    chill: "4 hours, overnight is best",
    calories: 175,
    proteinGrams: 17,
    netCarbsGrams: 5,
    sugarGrams: 2,
    fatGrams: 10,
    fiberGrams: 2,
    tags: ["Diabetic friendly", "High protein", "Low sugar", "Fall"],
    crust: [
      "1 1/4 cups almond flour",
      "3 tbsp melted butter",
      "1 tbsp allulose or monk fruit erythritol blend",
      "1 tsp cinnamon",
      "Pinch of salt",
    ],
    filling: [
      "16 oz low-fat cream cheese, softened",
      "3/4 cup nonfat Greek yogurt",
      "1 cup low-fat cottage cheese, blended completely smooth",
      "3/4 cup pumpkin puree (not pumpkin pie filling)",
      "3 large eggs",
      "1/3 cup vanilla protein powder",
      "1/2 cup allulose",
      "1 1/2 tsp pumpkin pie spice",
      "1 tsp vanilla extract",
      "Pinch of salt",
    ],
    steps: [
      "Heat the oven to 325F. Line a 9-inch springform pan with parchment on the bottom.",
      "Mix the crust ingredients, press firmly into the pan, and bake 8 minutes.",
      "Blend the cottage cheese on its own until totally smooth.",
      "Beat the cream cheese until smooth, then add the blended cottage cheese, Greek yogurt, pumpkin puree, protein powder, allulose, pumpkin pie spice, vanilla, and salt. Beat until silky.",
      "Add the eggs one at a time, mixing just until combined.",
      "Pour over the crust and bake 40 to 45 minutes, until the edges are set and the center just jiggles.",
      "Turn the oven off, crack the door, and cool in the oven for 1 hour. Chill at least 4 hours before slicing.",
    ],
    tips: [
      "Serve with whipped Greek yogurt instead of whipped cream.",
      "Make sure the can says pumpkin puree, not pumpkin pie filling. Pie filling has added sugar.",
    ],
  },
  {
    slug: "lemon-blueberry-protein-cheesecake",
    title: "Lemon Blueberry Protein Cheesecake",
    description:
      "Bright lemon and fresh blueberries. The berries add a little carb, but also fiber, and they hold up far better than a sweet blueberry sauce.",
    servings: 8,
    prepMinutes: 20,
    cookMinutes: 40,
    chill: "4 hours, overnight is best",
    calories: 180,
    proteinGrams: 18,
    netCarbsGrams: 5,
    sugarGrams: 2,
    fatGrams: 11,
    fiberGrams: 1,
    tags: ["Diabetic friendly", "High protein", "Low sugar", "Fruit"],
    crust: [
      "1 1/4 cups almond flour",
      "3 tbsp melted butter",
      "1 tbsp allulose or monk fruit erythritol blend",
      "Pinch of salt",
    ],
    filling: [
      "16 oz low-fat cream cheese, softened",
      "1 cup nonfat Greek yogurt",
      "1 cup low-fat cottage cheese, blended completely smooth",
      "3 large eggs",
      "1/3 cup vanilla protein powder",
      "2/3 cup allulose",
      "Zest of 1 lemon",
      "2 tbsp lemon juice",
      "1 tbsp vanilla extract",
      "Pinch of salt",
      "3/4 cup fresh blueberries, folded in last",
    ],
    steps: [
      "Heat the oven to 325F. Line a 9-inch springform pan with parchment on the bottom.",
      "Mix the crust ingredients, press firmly into the pan, and bake 8 minutes.",
      "Blend the cottage cheese on its own until totally smooth.",
      "Beat the cream cheese until smooth, then add the blended cottage cheese, Greek yogurt, protein powder, allulose, lemon zest, lemon juice, vanilla, and salt. Beat until silky.",
      "Add the eggs one at a time, mixing just until combined, then gently fold in the blueberries.",
      "Pour over the crust and bake 35 to 40 minutes, until the edges are set and the center just jiggles.",
      "Turn the oven off, crack the door, and cool in the oven for 1 hour. Chill at least 4 hours before slicing.",
    ],
    tips: [
      "Top with extra fresh berries to serve, rather than a sauce.",
      "Frozen blueberries work, but thaw and pat them dry first so they do not bleed into the filling.",
    ],
  },
];

export const recipes: Recipe[] = [...cheesecakeRecipes, ...paleoRecipes, ...paleoRecipes2, ...frenchRecipes, ...italianRecipes, ...indianRecipes, ...russianRecipes, ...mexicanRecipes, ...japaneseRecipes, ...chineseRecipes, ...thaiRecipes, ...mediterraneanRecipes];

export function getRecipe(slug: string): Recipe | undefined {
  return recipes.find((r) => r.slug === slug);
}
