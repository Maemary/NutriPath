import { DAYS } from "../data/options";

export function isCheatDay(profile, date = new Date()) {
  return Boolean(profile.cheatDay) && DAYS[date.getDay()] === profile.cheatDay;
}

// "pizza, ice cream" -> ["pizza", "ice cream"]
export function cheatFoodsList(profile) {
  return (profile.cheatFoods || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}

const CAREFUL = ["Diabetes", "High blood pressure", "High cholesterol", "Ulcer / Acid reflux"];

export function cheatWarning(profile) {
  const matches = profile.conditions.filter((c) => CAREFUL.includes(c));
  return matches.length
    ? `Because of ${matches.join(", ")}, keep your treat small and avoid very sugary, salty or fried options.`
    : null;
}