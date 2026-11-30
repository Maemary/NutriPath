import { MEALS } from "../data/meals";
import { CONDITIONS, ALLERGIES, FOODS } from "../data/options";

const TYPES = ["breakfast", "lunch", "dinner"];

export function checkMeals() {
  const problems = [];
  const ids = new Set();

  MEALS.forEach((m) => {
    if (ids.has(m.id)) problems.push(`Duplicate id ${m.id} (${m.name})`);
    ids.add(m.id);

    if (!TYPES.includes(m.mealType)) problems.push(`${m.name}: bad mealType "${m.mealType}"`);
    m.foods.forEach((f) => FOODS.includes(f) || problems.push(`${m.name}: unknown food "${f}"`));
    m.allergens.forEach((a) => ALLERGIES.includes(a) || problems.push(`${m.name}: unknown allergen "${a}"`));
    [...m.goodFor, ...m.avoidFor].forEach(
      (c) => CONDITIONS.includes(c) || problems.push(`${m.name}: unknown condition "${c}"`)
    );
  });

  if (problems.length) console.warn("⚠️ Meal data problems:\n" + problems.join("\n"));
  else console.log(`✅ ${MEALS.length} meals, no tag problems`);

  // How many meals suit each condition, per meal type (0 = gap to fill)
  const coverage = {};
  CONDITIONS.filter((c) => c !== "General healthy eating").forEach((c) => {
    coverage[c] = {};
    TYPES.forEach((t) => {
      coverage[c][t] = MEALS.filter((m) => m.mealType === t && m.goodFor.includes(c)).length;
    });
  });
  console.table(coverage);
}