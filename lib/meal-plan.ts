export type MealDay = {
  day: string;
  title: string;
  breakfast: string;
  lunch: string;
  dinner: string;
  dessert: string;
};

export type ShoppingGroup = {
  group: string;
  items: string[];
};

// One week, for 2 people, built only from recipes already on this site.
// Breakfast, lunch and dinner are a full recipe each, serving 2.
// Dessert is one slice a night from a single cheesecake baked at the
// start of the week. This week it is Classic Vanilla. Next week, swap
// in Pumpkin Spice, Chocolate Peanut Butter, or Lemon Blueberry and
// use the same shopping list, swapping only the cheesecake flavour.
// Pot roast and roast chicken serve 4, so those nights have leftovers
// for lunch the next day if you want them.
export const weekPlan: MealDay[] = [
  {
    day: "Day 1 — Monday",
    title: "Steak day",
    breakfast: "steak-eggs-spinach-mushrooms",
    lunch: "grilled-chicken-caesar-no-croutons",
    dinner: "ribeye-creamed-spinach-mushrooms",
    dessert: "classic-vanilla-protein-cheesecake",
  },
  {
    day: "Day 2 — Tuesday",
    title: "Seafood day",
    breakfast: "smoked-salmon-spinach-egg-breakfast",
    lunch: "seared-salmon-garlicky-swiss-chard",
    dinner: "garlic-butter-shrimp-kale-lemon",
    dessert: "classic-vanilla-protein-cheesecake",
  },
  {
    day: "Day 3 — Wednesday",
    title: "Slow and hearty day",
    breakfast: "bacon-egg-kale-skillet-avocado",
    lunch: "taco-lettuce-wraps-ground-beef",
    dinner: "slow-cooker-pot-roast-collard-greens",
    dessert: "classic-vanilla-protein-cheesecake",
  },
  {
    day: "Day 4 — Thursday",
    title: "Chicken and lamb day",
    breakfast: "sausage-collard-greens-hash",
    lunch: "chicken-caesar-wrap-collard",
    dinner: "lamb-chops-mint-chimichurri-kale",
    dessert: "classic-vanilla-protein-cheesecake",
  },
  {
    day: "Day 5 — Friday",
    title: "Pork and turkey day",
    breakfast: "bacon-egg-kale-skillet-avocado",
    lunch: "turkey-meatballs-tomato-basil-spinach",
    dinner: "pork-belly-brussels-greens",
    dessert: "classic-vanilla-protein-cheesecake",
  },
  {
    day: "Day 6 — Saturday",
    title: "Beef day",
    breakfast: "steak-eggs-spinach-mushrooms",
    lunch: "beef-broccoli-rabe-stir-fry",
    dinner: "venison-backstrap-mushroom-spinach",
    dessert: "classic-vanilla-protein-cheesecake",
  },
  {
    day: "Day 7 — Sunday",
    title: "Roast day",
    breakfast: "smoked-salmon-spinach-egg-breakfast",
    lunch: "grilled-chicken-caesar-no-croutons",
    dinner: "roast-chicken-garlic-greens-pan",
    dessert: "classic-vanilla-protein-cheesecake",
  },
];

export const shoppingList: ShoppingGroup[] = [
  {
    group: "Meat and fish — the big shop",
    items: [
      "Ribeye or sirloin steaks, 2 1/2 lb total — steak and eggs twice, plus ribeye dinner",
      "Ground beef, 85% lean, 1 lb — taco lettuce wraps",
      "Beef chuck roast, 3 lb — slow-cooker pot roast, serves 4 with leftovers",
      "Flank steak, 1 lb — beef and broccoli rabe stir-fry",
      "Venison backstrap, 1 lb — or beef tenderloin if you do not have venison",
      "Pork sausage, sugar-free, 12 oz — sausage and collard greens hash",
      "Bacon, 1 lb pack — bacon, egg and kale skillet twice",
      "Pork belly, 1 lb — crispy pork belly dinner",
      "Ground turkey, 1 lb — turkey meatballs",
      "Chicken breasts, 1 1/2 lb — grilled chicken Caesar and Caesar collard wraps",
      "Whole chicken, about 4 lb — Sunday roast, serves 4 with leftovers",
      "Lamb chops, 8 chops — lamb with mint chimichurri",
      "Salmon fillets, skin on, 12 oz — seared salmon over Swiss chard",
      "Smoked salmon, 12 oz — smoked salmon breakfast twice",
      "Large shrimp, peeled, 1 lb — garlic butter shrimp",
    ],
  },
  {
    group: "Eggs and dairy",
    items: [
      "Eggs, 3 dozen — about 26 eggs for breakfasts, plus 3 for the cheesecake",
      "Low-fat cream cheese, 16 oz — one cheesecake",
      "Nonfat Greek yogurt, 1 cup — cheesecake, plus extra for serving if you like",
      "Low-fat cottage cheese, 1 cup — cheesecake, blend it smooth first",
      "Heavy cream, 1/2 cup — creamed spinach",
      "Butter or ghee, 1 lb — most recipes use 2 to 3 tbsp",
      "Cheddar, 2 slices — only if you add the bunless burger this week, otherwise skip",
      "Parmesan, 1 block — Caesar salads, creamed spinach, collard wraps",
    ],
  },
  {
    group: "Leafy greens and vegetables — buy the big bags",
    items: [
      "Baby spinach, 4 x 5 oz bags — steak and eggs, salmon breakfasts, turkey meatballs, cod nights",
      "Kale, 2 large bunches — bacon and egg skillet, garlic butter shrimp, roast chicken greens",
      "Swiss chard, 2 bunches — seared salmon, roast chicken, beef heart nights",
      "Collard greens, 2 bunches — sausage hash and slow-cooker pot roast",
      "Romaine hearts, 3 — grilled chicken Caesar twice",
      "Butter lettuce, 1 head — taco lettuce wraps",
      "Arugula, 1 bag — only if you add the bunless burger or flank steak salad",
      "Cabbage, 1 head — braised cabbage, or egg roll in a bowl if you swap a dinner",
      "Broccoli rabe, 2 bunches — beef and broccoli rabe stir-fry",
      "Brussels sprouts, 2 cups — crispy pork belly dinner",
      "Mushrooms, 16 oz — steak and eggs, ribeye dinner, venison dinner",
      "Onions, 3 — sausage hash, pot roast, pork chops nights",
      "Avocados, 4 — bacon and egg skillet, taco wraps",
      "Lemons, 4 — chicken thighs, salmon, shrimp, Caesar dressing",
      "Limes, 2 — taco wraps",
      "Fresh parsley, 2 bunches — chimichurri for lamb and flank steak",
      "Fresh mint, 1 bunch — lamb chimichurri",
      "Fresh basil, 1 bunch — turkey meatballs",
      "Garlic, 2 heads — almost every recipe",
      "Ginger, 1 small piece — beef stir-fry, if you swap it in",
    ],
  },
  {
    group: "Pantry, fats and spices — check before you shop",
    items: [
      "Olive oil and avocado oil",
      "Coconut aminos, 1 bottle — beef stir-fry and egg roll in a bowl",
      "Apple cider vinegar and red wine vinegar",
      "Dijon mustard",
      "Mayonnaise, avocado oil based if possible — Caesar dressing",
      "Anchovy fillets or anchovy paste — Caesar dressing",
      "Capers, 1 small jar — only if you swap in chicken thighs with lemon and capers",
      "Crushed tomatoes, 14 oz can, no added sugar — turkey meatballs",
      "Tomato paste, 1 small tube — pot roast",
      "Beef broth, 2 cups — pot roast",
      "Chicken broth, 1/2 cup — only if you swap in chicken thighs with lemon and capers",
      "Almond flour, 1 1/4 cups — cheesecake crust, plus 1/4 cup for meatballs",
      "Vanilla protein powder, 1/3 cup — cheesecake",
      "Allulose or monk fruit erythritol blend, about 3/4 cup — cheesecake",
      "Unsweetened cocoa powder — only if you bake the chocolate cheesecake instead",
      "Cumin, chili powder, smoked paprika, Italian seasoning, pumpkin pie spice",
      "Salt, black pepper, red pepper flakes",
    ],
  },
  {
    group: "Cheesecake for the week — bake once",
    items: [
      "Make 1 Classic Vanilla Protein Cheesecake on Sunday or Monday. It makes 8 slices, one a night, with a spare.",
      "Next week, bake a different flavour and keep the rest of the list the same: Pumpkin Spice, Chocolate Peanut Butter, or Lemon Blueberry.",
      "Do not bake all four cheesecakes in one week. That is 32 slices.",
    ],
  },
];
