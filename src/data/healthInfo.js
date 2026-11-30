// Tips shown for each health goal (keys must match CONDITIONS in options.js)
export const TIPS = {
  "Weight loss": [
    "Fill half your plate with vegetables. They're filling and low in calories.",
    "Drink a glass of water before meals. Thirst is often mistaken for hunger.",
    "Aim for slow, steady loss of about 0.5–1 kg a week. It's easier to keep off.",
    "Go easy on swallow: a fist-sized portion of eba, amala or semo is enough. Fill up on the soup and its vegetables.",
  ],
  "Weight gain": [
    "Eat every 3–4 hours and add healthy snacks like nuts, yogurt or avocado.",
    "Add calorie-dense healthy foods: nut butters, olive oil, whole milk.",
    "Pair eating with strength exercise so you build muscle, not just fat.",
    "Add groundnuts, avocado (pear) or an extra boiled egg to meals for healthy extra calories.",
  ],
  "Diabetes": [
    "Choose whole grains over white rice and white bread.",
    "Keep starchy foods (yam, rice, plantain) to about a quarter of your plate.",
    "Don't skip meals, and check your blood sugar as your doctor advises.",
    "Unripe plantain, beans and ofada rice raise blood sugar more slowly than white rice or ripe dodo.",
  ],
  "High blood pressure": [
    "Cut down on salt and stock cubes. Flavour with herbs and spices instead.",
    "Potassium-rich foods like bananas, plantain and leafy greens can help.",
    "Limit processed and canned foods, which are often high in salt.",
    "Use fewer seasoning cubes. Crayfish, iru (locust beans), fresh pepper and herbs add flavour with less salt.",
  ],
  "High cholesterol": [
    "Choose grilled, boiled or baked food over fried.",
    "Oats and beans contain soluble fibre, which helps lower cholesterol.",
    "Swap fatty red meat for fish or skinless chicken more often.",
    "Use palm oil and groundnut oil sparingly, and choose pepper soup or grilled fish over fried meat.",
  ],
  "PCOS": [
    "Balance each meal with protein, fibre and healthy fats to keep blood sugar steady.",
    "Regular physical activity can improve how your body uses insulin.",
    "Limit sugary drinks and refined snacks.",
    "Swap malt and soft drinks for water, zobo without added sugar, or unsweetened tiger nut drink.",
  ],
  "Anaemia": [
    "Eat iron-rich foods: beans, leafy greens, lean red meat and fish.",
    "Have vitamin C (oranges, peppers) with iron-rich meals to absorb more iron.",
    "Avoid tea or coffee right after meals. They can reduce iron absorption.",
    "Ugwu, waterleaf and efo are great for iron. Eat an orange with them to absorb more.",
  ],
  "Ulcer / Acid reflux": [
    "Eat smaller meals more often instead of a few large ones.",
    "Avoid very spicy, fried or acidic foods if they trigger symptoms.",
    "Wait 2–3 hours after eating before lying down.",
    "Go easy on very peppery soups, suya spice and stews if they trigger symptoms. Pap (ogi) is usually gentle.",
  ],
  "General healthy eating": [
    "Aim for a colourful plate. Different colours mean different nutrients.",
    "Drink water throughout the day, not just when you're thirsty.",
    "Try to move for at least 30 minutes on most days.",
    "Eat local fruits in season: oranges, pawpaw, watermelon, agbalumo and mango.",
  ],
};

export const FACTS = [
  "Ugwu (fluted pumpkin leaves) is rich in iron, vitamin A and protein, a great reason to add it to your soups.",
  "Ofada rice is unpolished, so it keeps more fibre and B vitamins than white rice.",
  "Red palm oil is one of the richest sources of vitamin A, but it's high in saturated fat, so a little goes a long way.",
  "Zobo (hibiscus drink) without added sugar is a refreshing, low-calorie swap for soft drinks.",
  "Garden eggs are low in calories and high in fibre, a perfect snack.",
  "Moi moi and akara are made from beans, so they give you plant protein and fibre.",
  "Your body is about 50–60% water. Even mild dehydration can lower your energy and focus.",
  "Fibre keeps you full for longer. Most adults need around 25–30 g a day, and many get less.",
  "It takes about 20 minutes for your brain to register that you're full, so eating slowly helps.",
  "Leafy greens like spinach and ugwu are rich in iron and folate.",
  "Eating vitamin C with iron-rich foods helps your body absorb more of the iron.",
  "Short sleep is linked to stronger hunger and cravings the next day.",
  "Beans and lentils give you protein and fibre together, which means steady energy.",
  "Oily fish such as mackerel, sardines and salmon are rich in omega-3 fats, which support heart health.",
  "Whole grains keep the bran and germ, where most of the fibre, B vitamins and minerals are.",
  "Many packaged foods hide salt and sugar. Checking labels is a quick win.",
];

export const FAQS = [
  {
    q: "Can I still eat swallow?",
    a: "Yes. Eba, amala, semo and wheat swallow are in several meals. Keep the portion about the size of your fist, especially for weight loss or diabetes, and enjoy plenty of the soup and vegetables.",
  },
  {
    q: "How are my meals chosen?",
    a: "Meals are matched to your health goals and the foods you like. Anything with your allergens, foods you don't like, or foods that don't suit your condition is removed.",
  },
  {
    q: "Why does my plan change each day?",
    a: "For variety. Your plan stays the same for the whole day and refreshes at midnight. You can also pick an alternative for any meal.",
  },
  {
    q: "What is BMI?",
    a: "Body Mass Index is your weight (kg) divided by your height (m) squared. 18.5–24.9 is the healthy range for most adults, but it's only a rough guide. It doesn't account for muscle, age or body shape.",
  },
  {
    q: "Can I change my answers?",
    a: "Yes. Tap ⚙️ Settings to update your weight, height, goals, likes, dislikes, allergies, cheat day and meal times.",
  },
  {
    q: "Are cheat days okay?",
    a: "An occasional treat can make healthy eating easier to stick with. Keep it to one moderate meal, and take extra care if you have diabetes or high blood pressure.",
  },
  {
    q: "Why didn't I get a notification?",
    a: "Notifications only arrive while the app or browser is open, and only if you allowed them. Also check that Do Not Disturb is off on your device.",
  },
  {
    q: "Is this medical advice?",
    a: "No. The app gives general suggestions. Always follow your doctor's or dietitian's advice for your condition.",
  },
  {
  q: "How is my calorie target worked out?",
  a: "We use the Mifflin-St Jeor formula with your weight, height, age and sex, multiplied by your activity level. Then we take off 500 kcal for weight loss or add 400 kcal for weight gain. It never goes below 1200 kcal (female) or 1500 kcal (male).",
},
{
  q: "How do I move NutriPath to a new phone?",
  a: "Go to ⚙️ Settings → Backup → Download backup, and send the file to your new phone (e.g. by email or WhatsApp). Open NutriPath there, finish onboarding, then use Restore from backup.",
},
];

// Simple swaps for everyday Nigerian meals
export const SWAPS = [
  { from: "White rice", to: "Ofada or brown rice" },
  { from: "Fried dodo", to: "Boiled or roasted plantain (boli)" },
  { from: "Malt & soft drinks", to: "Water or zobo with no added sugar" },
  { from: "Fried meat in stew", to: "Grilled fish or skinless chicken" },
  { from: "Lots of seasoning cubes", to: "Crayfish, iru, fresh pepper & herbs" },
  { from: "White bread", to: "Whole-wheat bread" },
  { from: "Puff-puff & chin chin", to: "Groundnuts, fruit or roasted corn" },
];

// Portion sizes using your own hand (it grows with you, so it fits your body)
export const PORTIONS = [
  { icon: "✊", size: "1 fist", what: "Carbs: swallow, rice, yam, pasta or plantain" },
  { icon: "✋", size: "1 palm", what: "Protein: fish, chicken, meat, beans or eggs" },
  { icon: "🙌", size: "2 cupped hands", what: "Vegetables: ugwu, efo, salad, okra" },
  { icon: "👍", size: "1 thumb", what: "Fats: oil, butter or groundnut paste" },
];
