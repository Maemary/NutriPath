import { MEALS, SNACKS } from "../data/meals";
import { getCalorieTarget } from "./body";

const GENERAL = "General healthy eating";

// share of the daily target for each meal
const MEAL_SHARE = { breakfast: 0.3, lunch: 0.4, dinner: 0.3 };

// 0 when the meal is the right size, up to 3 when it's far off
function sizePenalty(meal, slotTarget) {
  if (!slotTarget) return 0;
  return Math.min(Math.abs(meal.calories - slotTarget) / 150, 3);
}


// 1. Remove meals that are unsafe or that the user doesn't want
function isAllowed(meal, profile) {
  const dislikes = profile.dislikes || []; // older profiles may not have this
  const hasAllergen = meal.allergens.some((a) => profile.allergies.includes(a));
  const shouldAvoid = meal.avoidFor.some((c) => profile.conditions.includes(c));
  const hasDisliked = meal.foods.some((f) => dislikes.includes(f));
  return !hasAllergen && !shouldAvoid && !hasDisliked;
}

// 2. Score how well a meal fits the user
function score(meal, profile) {
  let s = 0;
  profile.conditions.forEach((c) => {
    if (c === GENERAL || meal.goodFor.includes(c)) s += 3;
  });
  meal.foods.forEach((f) => {
    if (profile.likes.includes(f)) s += 1;
  });
  return s;
}

// Today's day number (changes at local midnight)
function dayNumber(date) {
  return Math.floor((date - date.getTimezoneOffset() * 60000) / 86400000);
}

// Same seed always gives the same number between 0 and 1
function seededRandom(seed) {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

// 3 + 4. Rank meals for one meal type and pick main + alternatives
export function recommendMeal(mealType, profile, date = new Date()) {
  const day = dayNumber(date);

  const target = getCalorieTarget(profile);
const slotTarget = target ? target * MEAL_SHARE[mealType] : null;

  const ranked = MEALS
    .filter((m) => m.mealType === mealType && isAllowed(m, profile))
    .map((m) => ({
      meal: m,
      // the random part is below 1, so it only breaks ties between equal scores
      rank: score(m, profile) - sizePenalty(m, slotTarget) + seededRandom(day * 100 + m.id),
    }))
    .sort((a, b) => b.rank - a.rank)
    .map((r) => r.meal);

  return {
    main: ranked[0] || null,
    alternatives: ranked.slice(1, 3),
  };
}

export function getDailyPlan(profile, date = new Date()) {
  const plan = {
    breakfast: recommendMeal("breakfast", profile, date),
    lunch: recommendMeal("lunch", profile, date),
    dinner: recommendMeal("dinner", profile, date),
  };
  plan.totalCalories = ["breakfast", "lunch", "dinner"]
    .reduce((sum, t) => sum + (plan[t].main?.calories || 0), 0);
  return plan;
}

// healthy snacks that fit the calories left, the user's allergies and dislikes
export function suggestSnacks(profile, remaining) {
  const dislikes = profile.dislikes || [];
  return SNACKS.filter((s) =>
    s.calories <= remaining &&
    !s.allergens.some((a) => profile.allergies.includes(a)) &&
    !s.foods.some((f) => dislikes.includes(f))
  )
    // most filling first, so a big gap (e.g. weight gain) gets useful suggestions
    .sort((a, b) => b.calories - a.calories)
    .slice(0, 3);
}