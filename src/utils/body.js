import { ACTIVITY_LEVELS, FOOD_GROUPS } from "../data/options";

// true when the user liked enough foods in every group (e.g. 2 carbs, 2 proteins, 1 fruit/veg)
export function hasEnoughLikes(likes = []) {
  return FOOD_GROUPS.every(
    (g) => g.items.filter((i) => likes.includes(i)).length >= g.min
  );
}
// Weight in kg, height in cm (stored as text from the form, so convert with Number)

export function isValidWeight(w) {
  const n = Number(w);
  return w !== "" && n >= 20 && n <= 350;
}

export function isValidHeight(h) {
  const n = Number(h);
  return h !== "" && n >= 50 && n <= 250;
}

export function getBmi(profile) {
  if (!isValidWeight(profile.weight ?? "") || !isValidHeight(profile.height ?? "")) return null;
  const m = Number(profile.height) / 100;
  return Math.round((Number(profile.weight) / (m * m)) * 10) / 10;
}

export function bmiLabel(bmi) {
  if (bmi < 18.5) return { text: "Underweight", tone: "info" };
  if (bmi < 25) return { text: "Healthy range", tone: "good" };
  if (bmi < 30) return { text: "Overweight", tone: "warn" };
  return { text: "Obese range", tone: "warn" };
}

// Ticking a food as "like" removes it from "don't like", and the other way round
export function toggleFood(data, field, item) {
  const other = field === "likes" ? "dislikes" : field === "dislikes" ? "likes" : null;
  const list = data[field] || [];
  const adding = !list.includes(item);
  const next = {
    ...data,
    [field]: adding ? [...list, item] : list.filter((x) => x !== item),
  };
  if (adding && other) next[other] = (data[other] || []).filter((x) => x !== item);
  return next;
}

export function isValidAge(a) {
  const n = Number(a);
  return a !== "" && Number.isInteger(n) && n >= 13 && n <= 100;
}

// true when we have everything the formula needs
export function hasTargetInfo(p) {
  return isValidWeight(p.weight ?? "") && isValidHeight(p.height ?? "") &&
    isValidAge(p.age ?? "") && Boolean(p.sex) && Boolean(p.activity);
}

// Mifflin-St Jeor x activity, adjusted for the user's goal
export function getCalorieTarget(profile) {
  if (!hasTargetInfo(profile)) return null;

  const w = Number(profile.weight), h = Number(profile.height), a = Number(profile.age);
  const bmr = 10 * w + 6.25 * h - 5 * a + (profile.sex === "male" ? 5 : -161);
  const factor = ACTIVITY_LEVELS.find((l) => l.id === profile.activity)?.factor || 1.2;
  let target = bmr * factor;

  const loss = profile.conditions.includes("Weight loss");
  const gain = profile.conditions.includes("Weight gain");
  if (loss && !gain) target -= 500;
  if (gain && !loss) target += 400;

  // never recommend too little
  const minimum = profile.sex === "male" ? 1500 : 1200;
  return Math.round(Math.max(target, minimum) / 10) * 10;
}
