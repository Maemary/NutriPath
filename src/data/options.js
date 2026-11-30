export const CONDITIONS = [
  "Weight loss", "Weight gain", "Diabetes", "High blood pressure",
  "High cholesterol", "PCOS", "Anaemia", "Ulcer / Acid reflux", "General healthy eating",
];

export const ALLERGIES = [
  "Peanuts", "Tree nuts", "Dairy", "Eggs", "Gluten", "Shellfish", "Fish", "Soy",
];

// Foods grouped so users pick a balanced mix; `min` = how many they must like
export const FOOD_GROUPS = [
  {
    name: "Carbs", why: "for energy", min: 2,
    items: ["Rice", "Yam", "Plantain", "Swallow", "Corn", "Oats", "Pasta", "Bread"],
  },
  {
    name: "Proteins", why: "for muscle and repair", min: 2,
    items: ["Chicken", "Fish", "Beef", "Goat meat", "Eggs", "Beans", "Tofu"],
  },
  {
    name: "Fruits & vegetables", why: "for vitamins and minerals", min: 1,
    items: ["Fruits", "Vegetables", "Leafy greens", "Okra"],
  },
];

// Local names shown in brackets in the food lists (the saved value stays the same)
export const FOOD_NAMES = {
  Plantain: "Plantain (dodo, boli)",
  Swallow: "Swallow (eba, amala, semo)",
  Corn: "Corn (pap, agidi)",
  Beans: "Beans (ewa)",
  "Leafy greens": "Leafy greens (ugwu, efo)",
  Okra: "Okra (ila)",
  Peanuts: "Peanuts (groundnuts)",
};

// Small picture shown next to each food / allergy (change any emoji here)
export const ICONS = {
  // foods
  Rice: "🍚", Yam: "🍠", Plantain: "🍌", Swallow: "🍙", Corn: "🌽", Oats: "🥣", Pasta: "🍝", Bread: "🍞",
  Chicken: "🍗", Fish: "🐟", Beef: "🥩", "Goat meat": "🐐", Eggs: "🥚", Beans: "🫘", Tofu: "🧈",
  Fruits: "🍎", Vegetables: "🥦", "Leafy greens": "🥬", Okra: "🥒",
  // allergies
  Peanuts: "🥜", "Tree nuts": "🌰", Dairy: "🥛", Gluten: "🌾", Shellfish: "🦐", Soy: "🫛",
};

// every food in one list (used for dislikes and to check meal tags)
export const FOODS = FOOD_GROUPS.flatMap((g) => g.items);


export const MEAL_TIMES = {
  breakfast: "08:00",
  lunch: "13:00",
  dinner: "19:00",
};

export const DAYS = [
  "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday",
];

export const ACTIVITY_LEVELS = [
  { id: "sedentary", label: "Mostly sitting (little or no exercise)", factor: 1.2 },
  { id: "light",     label: "Lightly active (exercise 1–3 days a week)", factor: 1.375 },
  { id: "moderate",  label: "Moderately active (3–5 days a week)", factor: 1.55 },
  { id: "very",      label: "Very active (6–7 days a week)", factor: 1.725 },
];