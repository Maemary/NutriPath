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
