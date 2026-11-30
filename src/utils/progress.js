const KEY = "progress";
const ALL_MEALS = ["breakfast", "lunch", "dinner"];

// "2026-11-30" in the user's own time zone
export function dateKey(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

// { eaten: { "2026-11-30": ["breakfast", "lunch"] }, weights: [{ date, kg }] }
export function loadProgress() {
  const p = JSON.parse(localStorage.getItem(KEY)) || {};
  return { eaten: p.eaten || {}, weights: p.weights || [] };
}

function saveProgress(p) {
  localStorage.setItem(KEY, JSON.stringify(p));
  return p;
}

export function toggleEaten(mealType, date = new Date()) {
  const p = loadProgress();
  const k = dateKey(date);
  const list = p.eaten[k] || [];
  p.eaten[k] = list.includes(mealType)
    ? list.filter((t) => t !== mealType)
    : [...list, mealType];
  return saveProgress(p);
}

// one weight per day; logging again the same day replaces it
export function logWeight(kg, date = new Date()) {
  const p = loadProgress();
  const k = dateKey(date);
  p.weights = [...p.weights.filter((w) => w.date !== k), { date: k, kg: Number(kg) }]
    .sort((a, b) => a.date.localeCompare(b.date));
  return saveProgress(p);
}

// adds the profile's weight to the log if it's new or has changed
export function syncWeight(profile) {
  if (!profile.weight) return;
  const { weights } = loadProgress();
  const last = weights[weights.length - 1];
  if (!last || last.kg !== Number(profile.weight)) logWeight(profile.weight);
}

function fullDay(p, date) {
  const list = p.eaten[dateKey(date)] || [];
  return ALL_MEALS.every((t) => list.includes(t));
}

// days in a row with all 3 meals eaten (today counts once it's complete)
export function getStreak(p, today = new Date()) {
  const d = new Date(today);
  if (!fullDay(p, d)) d.setDate(d.getDate() - 1); // today isn't over yet
  let streak = 0;
  while (fullDay(p, d)) {
    streak++;
    d.setDate(d.getDate() - 1);
  }
  return streak;
}

// meals eaten on each of the last `n` days, oldest first
export function lastDays(p, n = 7, today = new Date()) {
  return Array.from({ length: n }, (_, i) => {
    const d = new Date(today);
    d.setDate(d.getDate() - (n - 1 - i));
    return {
      key: dateKey(d),
      label: d.toLocaleDateString(undefined, { weekday: "short" }),
      count: (p.eaten[dateKey(d)] || []).length,
    };
  });
}