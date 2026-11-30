// mealType: "breakfast" | "lunch" | "dinner"
// foods:     must match FOODS in options.js (used for "likes")
// allergens: must match ALLERGIES in options.js
// goodFor:   conditions this meal suits (must match CONDITIONS)
// avoidFor:  conditions that should NOT get this meal
// Calories/macros are rough estimates per serving.

export const MEALS = [
  // ---------- BREAKFAST ----------
  {
    id: 1, name: "Oatmeal with banana & peanut butter", mealType: "breakfast",
    category: "Whole grain", calories: 380, protein: 12, carbs: 55, fat: 12,
    richIn: ["Fibre", "Potassium", "Healthy fats"],
    foods: ["Oats", "Fruits"], allergens: ["Peanuts"],
    goodFor: ["Weight gain", "High cholesterol", "High blood pressure", "Ulcer / Acid reflux"],
    avoidFor: [],
  },
  {
    id: 2, name: "Vegetable omelette with whole-wheat toast", mealType: "breakfast",
    category: "High protein", calories: 320, protein: 20, carbs: 22, fat: 16,
    richIn: ["Protein", "Vitamin A", "B vitamins"],
    foods: ["Eggs", "Vegetables", "Bread"], allergens: ["Eggs", "Gluten"],
    goodFor: ["Weight loss", "Diabetes", "PCOS"],
    avoidFor: [],
  },
  {
    id: 3, name: "Greek yogurt with berries & chia seeds", mealType: "breakfast",
    category: "Light", calories: 250, protein: 18, carbs: 28, fat: 7,
    richIn: ["Protein", "Calcium", "Antioxidants"],
    foods: ["Fruits"], allergens: ["Dairy"],
    goodFor: ["Weight loss", "Diabetes", "PCOS", "High blood pressure", "Ulcer / Acid reflux"],
    avoidFor: [],
  },
  {
    id: 4, name: "Akara (bean fritters) with pap", mealType: "breakfast",
    category: "Traditional", calories: 420, protein: 15, carbs: 50, fat: 18,
    richIn: ["Protein", "Fibre", "Iron"],
    foods: ["Beans"], allergens: [],
    goodFor: ["Anaemia", "Weight gain"],
    avoidFor: ["Ulcer / Acid reflux"],
  },
  {
    id: 5, name: "Boiled yam with egg sauce", mealType: "breakfast",
    category: "Energy boost", calories: 450, protein: 16, carbs: 65, fat: 14,
    richIn: ["Carbohydrates", "Protein", "Vitamin C"],
    foods: ["Yam", "Eggs", "Vegetables"], allergens: ["Eggs"],
    goodFor: ["Weight gain"],
    avoidFor: ["Diabetes", "Weight loss"],
  },

  // ---------- LUNCH ----------
  {
    id: 6, name: "Grilled chicken salad", mealType: "lunch",
    category: "Low carb", calories: 350, protein: 35, carbs: 15, fat: 16,
    richIn: ["Protein", "Fibre", "Vitamin K"],
    foods: ["Chicken", "Vegetables"], allergens: [],
    goodFor: ["Weight loss", "Diabetes", "High blood pressure", "PCOS", "High cholesterol", "Ulcer / Acid reflux"],
    avoidFor: [],
  },
  {
    id: 7, name: "Brown rice with beans stew & fish", mealType: "lunch",
    category: "Balanced", calories: 550, protein: 30, carbs: 70, fat: 14,
    richIn: ["Protein", "Fibre", "Omega-3"],
    foods: ["Rice", "Beans", "Fish"], allergens: ["Fish"],
    goodFor: ["Weight gain", "Anaemia", "High cholesterol"],
    avoidFor: [],
  },
  {
    id: 8, name: "Jollof rice with grilled chicken & plantain", mealType: "lunch",
    category: "Hearty", calories: 650, protein: 32, carbs: 85, fat: 20,
    richIn: ["Carbohydrates", "Protein", "Potassium"],
    foods: ["Rice", "Chicken", "Plantain"], allergens: [],
    goodFor: ["Weight gain"],
    avoidFor: ["Diabetes", "Weight loss"],
  },
  {
    id: 9, name: "Whole-wheat pasta with lean beef & tomato sauce", mealType: "lunch",
    category: "Balanced", calories: 520, protein: 30, carbs: 60, fat: 15,
    richIn: ["Iron", "Protein", "Fibre"],
    foods: ["Pasta", "Beef", "Vegetables"], allergens: ["Gluten"],
    goodFor: ["Anaemia", "Weight gain"],
    avoidFor: ["Ulcer / Acid reflux"],
  },
  {
    id: 10, name: "Lentil & vegetable soup with bread", mealType: "lunch",
    category: "Plant-based", calories: 400, protein: 20, carbs: 55, fat: 8,
    richIn: ["Fibre", "Iron", "Folate"],
    foods: ["Beans", "Vegetables", "Bread"], allergens: ["Gluten"],
    goodFor: ["Weight loss", "Diabetes", "High blood pressure", "High cholesterol", "Anaemia"],
    avoidFor: [],
  },

  // ---------- DINNER ----------
  {
    id: 11, name: "Baked salmon with steamed vegetables", mealType: "dinner",
    category: "Heart healthy", calories: 450, protein: 35, carbs: 15, fat: 25,
    richIn: ["Omega-3", "Protein", "Vitamin D"],
    foods: ["Fish", "Vegetables"], allergens: ["Fish"],
    goodFor: ["Weight loss", "Diabetes", "High blood pressure", "High cholesterol", "PCOS"],
    avoidFor: [],
  },
  {
    id: 12, name: "Efo riro with fish & wheat swallow", mealType: "dinner",
    category: "Traditional", calories: 500, protein: 28, carbs: 45, fat: 22,
    richIn: ["Iron", "Vitamin A", "Protein"],
    foods: ["Vegetables", "Fish"], allergens: ["Fish", "Gluten"],
    goodFor: ["Anaemia", "Weight gain"],
    avoidFor: [],
  },
  {
    id: 13, name: "Chicken & vegetable stir-fry with brown rice", mealType: "dinner",
    category: "Balanced", calories: 480, protein: 32, carbs: 50, fat: 14,
    richIn: ["Protein", "Fibre", "Vitamin C"],
    foods: ["Chicken", "Vegetables", "Rice"], allergens: ["Soy"],
    goodFor: ["Weight loss", "Diabetes", "PCOS"],
    avoidFor: [],
  },
  {
    id: 14, name: "Beef & vegetable stew with boiled plantain", mealType: "dinner",
    category: "Hearty", calories: 550, protein: 30, carbs: 55, fat: 20,
    richIn: ["Iron", "Protein", "Potassium"],
    foods: ["Beef", "Vegetables", "Plantain"], allergens: [],
    goodFor: ["Anaemia", "Weight gain"],
    avoidFor: [],
  },
  {
    id: 15, name: "Moi moi with steamed vegetables", mealType: "dinner",
    category: "Light", calories: 350, protein: 18, carbs: 35, fat: 12,
    richIn: ["Protein", "Fibre", "Folate"],
    foods: ["Beans", "Eggs", "Vegetables"], allergens: ["Eggs"],
    goodFor: ["Weight loss", "Diabetes", "High cholesterol", "Ulcer / Acid reflux"],
    avoidFor: [],
  },
    // ---------- MORE BREAKFAST ----------
  {
    id: 16, name: "Whole-wheat toast with avocado & boiled eggs", mealType: "breakfast",
    category: "Healthy fats", calories: 380, protein: 16, carbs: 30, fat: 22,
    richIn: ["Healthy fats", "Protein", "Fibre"],
    foods: ["Bread", "Eggs", "Fruits"], allergens: ["Gluten", "Eggs"],
    goodFor: ["Weight loss", "PCOS", "High cholesterol"],
    avoidFor: [],
  },
  {
    id: 17, name: "Sweet potato & spinach hash with eggs", mealType: "breakfast",
    category: "High fibre", calories: 340, protein: 15, carbs: 35, fat: 15,
    richIn: ["Vitamin A", "Iron", "Fibre"],
    foods: ["Vegetables", "Eggs"], allergens: ["Eggs"],
    goodFor: ["Weight loss", "Diabetes", "Anaemia", "PCOS"],
    avoidFor: [],
  },
  {
    id: 18, name: "Fruit smoothie with oats & milk", mealType: "breakfast",
    category: "Quick", calories: 330, protein: 12, carbs: 55, fat: 7,
    richIn: ["Vitamin C", "Calcium", "Fibre"],
    foods: ["Fruits", "Oats"], allergens: ["Dairy"],
    goodFor: ["Weight gain", "High blood pressure", "Ulcer / Acid reflux"],
    avoidFor: ["Diabetes"],
  },
  {
    id: 19, name: "Boiled plantain with garden egg sauce", mealType: "breakfast",
    category: "Traditional", calories: 360, protein: 8, carbs: 60, fat: 10,
    richIn: ["Potassium", "Fibre", "Vitamin A"],
    foods: ["Plantain", "Vegetables"], allergens: [],
    goodFor: ["High blood pressure", "Weight gain"],
    avoidFor: [],
  },
  {
    id: 20, name: "Oatmeal with apple & cinnamon", mealType: "breakfast",
    category: "Whole grain", calories: 290, protein: 8, carbs: 52, fat: 6,
    richIn: ["Fibre", "Vitamin C", "Manganese"],
    foods: ["Oats", "Fruits"], allergens: [],
    goodFor: ["Weight loss", "Diabetes", "High cholesterol", "High blood pressure", "Ulcer / Acid reflux"],
    avoidFor: [],
  },

  // ---------- MORE LUNCH ----------
  {
    id: 21, name: "Tuna & bean salad", mealType: "lunch",
    category: "High protein", calories: 380, protein: 30, carbs: 30, fat: 14,
    richIn: ["Protein", "Omega-3", "Fibre"],
    foods: ["Fish", "Beans", "Vegetables"], allergens: ["Fish"],
    goodFor: ["Weight loss", "Diabetes", "PCOS", "High cholesterol"],
    avoidFor: [],
  },
  {
    id: 22, name: "Chicken pepper soup with boiled yam", mealType: "lunch",
    category: "Traditional", calories: 480, protein: 35, carbs: 50, fat: 12,
    richIn: ["Protein", "Vitamin B6", "Potassium"],
    foods: ["Chicken", "Yam", "Vegetables"], allergens: [],
    goodFor: ["Weight gain"],
    avoidFor: ["Ulcer / Acid reflux"],
  },
  {
    id: 23, name: "Whole-wheat beef & vegetable wrap", mealType: "lunch",
    category: "On the go", calories: 450, protein: 28, carbs: 45, fat: 16,
    richIn: ["Iron", "Protein", "Zinc"],
    foods: ["Beef", "Bread", "Vegetables"], allergens: ["Gluten"],
    goodFor: ["Anaemia", "PCOS"],
    avoidFor: [],
  },
  {
    id: 24, name: "Rice & vegetable bowl with tofu", mealType: "lunch",
    category: "Plant-based", calories: 430, protein: 18, carbs: 60, fat: 12,
    richIn: ["Fibre", "Calcium", "Iron"],
    foods: ["Rice", "Vegetables", "Tofu"], allergens: ["Soy"],
    goodFor: ["High cholesterol", "High blood pressure", "Weight loss"],
    avoidFor: [],
  },
  {
    id: 25, name: "Unripe plantain porridge with fish", mealType: "lunch",
    category: "Traditional", calories: 470, protein: 25, carbs: 60, fat: 12,
    richIn: ["Potassium", "Fibre", "Protein"],
    foods: ["Plantain", "Fish", "Vegetables"], allergens: ["Fish"],
    goodFor: ["Diabetes", "High blood pressure"],
    avoidFor: [],
  },

  // ---------- MORE DINNER ----------
  {
    id: 26, name: "Grilled fish with sweet potato & salad", mealType: "dinner",
    category: "Heart healthy", calories: 430, protein: 32, carbs: 40, fat: 14,
    richIn: ["Omega-3", "Vitamin A", "Protein"],
    foods: ["Fish", "Vegetables"], allergens: ["Fish"],
    goodFor: ["Weight loss", "Diabetes", "High blood pressure", "High cholesterol", "Ulcer / Acid reflux"],
    avoidFor: [],
  },
  {
    id: 27, name: "Chicken & vegetable soup", mealType: "dinner",
    category: "Light", calories: 320, protein: 28, carbs: 20, fat: 12,
    richIn: ["Protein", "Vitamin A", "Zinc"],
    foods: ["Chicken", "Vegetables"], allergens: [],
    goodFor: ["Weight loss", "Diabetes", "High blood pressure", "Ulcer / Acid reflux"],
    avoidFor: [],
  },
  {
    id: 28, name: "Beans & plantain pottage", mealType: "dinner",
    category: "Hearty", calories: 520, protein: 22, carbs: 80, fat: 12,
    richIn: ["Fibre", "Iron", "Potassium"],
    foods: ["Beans", "Plantain"], allergens: [],
    goodFor: ["Anaemia", "Weight gain", "High cholesterol"],
    avoidFor: [],
  },
  {
    id: 29, name: "Lean beef & broccoli with rice", mealType: "dinner",
    category: "Balanced", calories: 500, protein: 35, carbs: 50, fat: 15,
    richIn: ["Iron", "Zinc", "Vitamin C"],
    foods: ["Beef", "Vegetables", "Rice"], allergens: [],
    goodFor: ["Anaemia", "Weight gain", "PCOS"],
    avoidFor: [],
  },
  {
    id: 30, name: "Whole-wheat pasta with chicken & vegetables", mealType: "dinner",
    category: "Balanced", calories: 520, protein: 30, carbs: 65, fat: 12,
    richIn: ["Protein", "Fibre", "B vitamins"],
    foods: ["Pasta", "Chicken", "Vegetables"], allergens: ["Gluten"],
    goodFor: ["Weight gain", "High cholesterol"],
    avoidFor: [],
  },

  
];

export const SNACKS = [
  { name: "Banana", calories: 105, allergens: [], foods: ["Fruits"] },
  { name: "Fruit salad", calories: 120, allergens: [], foods: ["Fruits"] },
  { name: "Carrot sticks with hummus", calories: 120, allergens: [], foods: ["Vegetables", "Beans"] },
  { name: "Boiled egg & cucumber slices", calories: 90, allergens: ["Eggs"], foods: ["Eggs", "Vegetables"] },
  { name: "Greek yogurt with honey", calories: 150, allergens: ["Dairy"], foods: [] },
  { name: "Handful of mixed nuts", calories: 180, allergens: ["Tree nuts"], foods: [] },
  { name: "Apple with peanut butter", calories: 200, allergens: ["Peanuts"], foods: ["Fruits"] },
  { name: "Whole-wheat toast with avocado", calories: 220, allergens: ["Gluten"], foods: ["Bread", "Fruits"] },
  { name: "Oat & banana smoothie", calories: 250, allergens: ["Dairy"], foods: ["Oats", "Fruits"] },
];