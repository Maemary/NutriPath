import { MEAL_TIMES } from "../data/options";
import { getDailyPlan } from "./recommend";
import { isCheatDay, cheatFoodsList } from "./cheatDay";


// Use the service worker if there is one (needed on Android),
// otherwise fall back to a normal notification (e.g. in npm run dev)
async function showNotification(title, options) {
  const reg = "serviceWorker" in navigator
    ? await navigator.serviceWorker.getRegistration()
    : null;
  const opts = { icon: "/icon-192.png", badge: "/icon-192.png", ...options };
  if (reg) reg.showNotification(title, opts);
  else new Notification(title, opts);
}

const LABELS = { breakfast: "Breakfast", lunch: "Lunch", dinner: "Dinner" };

export function notificationsSupported() {
  return "Notification" in window;
}

export async function askPermission() {
  if (!notificationsSupported()) return "unsupported";
  return await Notification.requestPermission(); // "granted" | "denied" | "default"
}

function sendMealNotification(type, profile) {
    if (type === "dinner" && isCheatDay(profile)) {
  const foods = cheatFoodsList(profile);
  showNotification("Cheat meal time! 🎉", {
    body: foods.length
      ? `Enjoy: ${foods.join(", ")}. Keep the portion moderate!`
      : "Enjoy a treat tonight. Keep the portion moderate!",
    tag: type,
  });
  return;
}
  const rec = getDailyPlan(profile)[type];
  if (!rec.main) return;

  const meal = rec.main;
  const alts = rec.alternatives.map((a) => a.name).join(" or ");

  showNotification(`${LABELS[type]} time! 🍽️`, {
    body:
      `${meal.name} · ${meal.calories} kcal (${meal.category})\n` +
      `Rich in: ${meal.richIn.join(", ")}` +
      (alts ? `\nOr try: ${alts}` : ""),
    tag: type, // replaces an older notification for the same meal
  });
}

function checkMealTimes(profile) {
  if (Notification.permission !== "granted") return;

  const now = new Date();
  const nowMinutes = now.getHours() * 60 + now.getMinutes();
  const today = now.toDateString();
  const sent = JSON.parse(localStorage.getItem("notified") || "{}");

 Object.entries({ ...MEAL_TIMES, ...profile.mealTimes }).forEach(([type, time]) => {
    const [h, m] = time.split(":").map(Number);
    const mealMinutes = h * 60 + m;

    // within 30 min after meal time, and not already sent today
    if (nowMinutes >= mealMinutes && nowMinutes < mealMinutes + 30 && sent[type] !== today) {
      sendMealNotification(type, profile);
      sent[type] = today;
    }
  });

  localStorage.setItem("notified", JSON.stringify(sent));
}

// Starts checking every minute; returns a function that stops it
export function startMealReminders(profile) {
  checkMealTimes(profile);
  const id = setInterval(() => checkMealTimes(profile), 60 * 1000);
  return () => clearInterval(id);
}

export function sendTestNotification(profile) {
  sendMealNotification("lunch", profile);
}