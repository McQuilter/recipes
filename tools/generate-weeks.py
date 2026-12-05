"""Generate lib/weeks.ts: 52 weekly meal plans from the 244 recipes.
Deterministic rotation, no new recipes invented. Run: python3 tools/generate-weeks.py
Themes cycle through 10 cuisines, so each theme returns about every 10 weeks
with different recipes. Breakfasts rotate through the egg/breakfast pool.
Dessert is one cheesecake per week, rotating through the 6 cheesecake flavours.
"""
import re, pathlib, json

root = pathlib.Path(__file__).resolve().parent.parent
files = [root/"lib/recipes.ts", root/"lib/paleo.ts"] + sorted((root/"lib/cuisines").glob("*.ts"))

recipes = []  # {slug, title, tags}
for p in files:
    txt = p.read_text()
    for m in re.finditer(r'slug: "([^"]+)",\s*\n\s*title: "([^"]+)",.*?tags: \[([^\]]+)\]', txt, re.S):
        slug, title, tagblob = m.groups()
        tags = re.findall(r'"([^"]+)"', tagblob)
        recipes.append({"slug": slug, "title": title, "tags": tags})

print(f"parsed {len(recipes)} recipes")
assert len(recipes) == 244, len(recipes)

groups = [
    ("French", ["French"]),
    ("Italian", ["Italian"]),
    ("Indian", ["Indian"]),
    ("Mexican", ["Mexican"]),
    ("Japanese", ["Japanese"]),
    ("Chinese / Asian", ["Chinese", "Asian"]),
    ("Thai / Korean / Vietnamese", ["Thai", "Korean", "Vietnamese"]),
    ("Mediterranean / Greek / Middle Eastern", ["Mediterranean", "Greek", "Middle Eastern"]),
    ("Russian / Eastern European", ["Russian", "Eastern European"]),
    ("Paleo / Keto", []),  # filled below: not in any cuisine group, not a cheesecake
]
cuisine_tags = set(t for _, ts in groups[:-1] for t in ts)
pools = {}
for label, tags in groups[:-1]:
    pools[label] = [r["slug"] for r in recipes if any(t in tags for t in r["tags"])]
pools["Paleo / Keto"] = [r["slug"] for r in recipes
    if not any(t in cuisine_tags for t in r["tags"])
    and "cheesecake" not in r["slug"]]
print({k: len(v) for k, v in pools.items()})

cheesecakes = [r["slug"] for r in recipes if "cheesecake" in r["slug"] or "Cheesecake" in r["title"]]
print("cheesecakes", cheesecakes)
assert len(cheesecakes) == 6, cheesecakes

# Breakfast pool: tagged Breakfast, plus a curated list of egg/breakfast
# dishes. Do NOT match on the substring "egg" alone -- that catches
# eggplant, egg rolls, and "green" dishes that are not breakfast.
breakfast = []
curated_breakfast = [
    "steak-eggs-spinach-mushrooms",
    "bacon-egg-kale-skillet-avocado",
    "sausage-collard-greens-hash",
    "smoked-salmon-spinach-egg-breakfast",
    "french-quiche-lorraine-crustless",
    "french-omelette-fines-herbes",
    "japanese-tamagoyaki",
    "mediterranean-shakshuka",
    "mexican-huevos-rancheros-no-tortilla",
    "mexican-chorizo-eggs-spinach",
    "italian-spinach-ricotta-frittata",
    "indian-egg-curry",
    "chinese-tomato-egg-stir-fry",
    "chinese-egg-drop-soup",
    "japanese-chawanmushi",
]
for r in recipes:
    if "Breakfast" in r["tags"] or r["slug"] in curated_breakfast:
        if r["slug"] not in breakfast:
            breakfast.append(r["slug"])
print("breakfast pool", len(breakfast), breakfast)

themes = [g[0] for g in groups]
days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]

def rotate(lst, n):
    n %= len(lst)
    return lst[n:] + lst[:n]

weeks = []
for w in range(1, 53):
    theme = themes[(w - 1) % len(themes)]
    cycle = (w - 1) // len(themes)
    pool = pools[theme]
    # exclude breakfast dishes from lunch/dinner pool
    mains = [s for s in pool if s not in breakfast and s not in cheesecakes]
    rotated = rotate(mains, cycle * 7)
    # take 14 distinct mains, wrapping if needed
    chosen = []
    i = 0
    while len(chosen) < 14:
        s = rotated[i % len(rotated)]
        if s not in chosen:
            chosen.append(s)
        i += 1
    lunches, dinners = chosen[:7], chosen[7:14]
    bfast = rotate(breakfast, (w - 1) * 3)
    # take 7 breakfasts, wrapping
    b = []
    i = 0
    while len(b) < 7:
        s = bfast[i % len(bfast)]
        if s not in b:
            b.append(s)
        i += 1
    dessert = cheesecakes[(w - 1) % len(cheesecakes)]
    weeks.append({
        "week": w,
        "theme": theme,
        "title": f"Week {w} — {theme}",
        "dessert": dessert,
        "days": [
            {"day": days[d], "breakfast": b[d], "lunch": lunches[d], "dinner": dinners[d], "dessert": dessert}
            for d in range(7)
        ],
    })

# sanity: every week has 21 distinct meal slugs (except dessert repeats nightly, by design)
for wk in weeks:
    slugs = [d["breakfast"] for d in wk["days"]] + [d["lunch"] for d in wk["days"]] + [d["dinner"] for d in wk["days"]]
    assert len(set(slugs)) == 21, (wk["week"], len(set(slugs)))
    assert len(wk["days"]) == 7

out = root / "lib/weeks.ts"
lines = []
lines.append("export type WeekDay = { day: string; breakfast: string; lunch: string; dinner: string; dessert: string };")
lines.append("")
lines.append("export type WeekPlan = { week: number; theme: string; title: string; dessert: string; days: WeekDay[] };")
lines.append("")
lines.append("// 52 weekly plans, generated deterministically from the 244 recipes")
lines.append("// by tools/generate-weeks.py. Themes cycle through 10 cuisines,")
lines.append("// breakfasts rotate through the egg/breakfast pool, dessert is one")
lines.append("// cheesecake per week, rotating through the 4 flavours.")
lines.append("export const weeks: WeekPlan[] = [")
for wk in weeks:
    lines.append("  {")
    lines.append(f'    week: {wk["week"]}, theme: "{wk["theme"]}", title: "{wk["title"]}", dessert: "{wk["dessert"]}",')
    lines.append("    days: [")
    for d in wk["days"]:
        lines.append(f'      {{ day: "{d["day"]}", breakfast: "{d["breakfast"]}", lunch: "{d["lunch"]}", dinner: "{d["dinner"]}", dessert: "{d["dessert"]}" }},')
    lines.append("    ],")
    lines.append("  },")
lines.append("];")
lines.append("")
lines.append("export function getWeek(n: number): WeekPlan | undefined {")
lines.append("  return weeks.find((w) => w.week === n);")
lines.append("}")
out.write_text("\n".join(lines) + "\n")
print(f"wrote {out} with {len(weeks)} weeks")
# show first and last week
print(json.dumps(weeks[0], indent=1))
print(json.dumps(weeks[-1], indent=1))
