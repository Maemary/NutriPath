import { useState, useEffect } from "react";
import { MEAL_TIMES } from "../data/options";
import MealCard from "./MealCard";
import CheatCard from "./CheatCard";
import { isCheatDay } from "../utils/cheatDay";
import {
  askPermission, startMealReminders, sendTestNotification, notificationsSupported,
} from "../utils/notifications";
import { getDailyPlan, suggestSnacks } from "../utils/recommend";
import { getBmi, bmiLabel, getCalorieTarget } from "../utils/body";
import { loadProgress, toggleEaten, getStreak, dateKey } from "../utils/progress";


const MEAL_TYPES = [
  ["breakfast", "Breakfast"],
  ["lunch", "Lunch"],
  ["dinner", "Dinner"],
];

export default function TodayPlan({ profile, onOpenSettings, onOpenProgress }) {
  const plan = getDailyPlan(profile);
  const cheat = isCheatDay(profile);
  const mealTimes = { ...MEAL_TIMES, ...profile.mealTimes };
  const bmi = getBmi(profile);
  const bmiInfo = bmi && bmiLabel(bmi);

  const [choice, setChoice] = useState({ breakfast: 0, lunch: 0, dinner: 0 });
  const [progress, setProgress] = useState(loadProgress);
const eatenToday = progress.eaten[dateKey()] || [];
const streak = getStreak(progress);
  const [permission, setPermission] = useState(
    notificationsSupported() ? Notification.permission : "unsupported"
  );

  useEffect(() => {
    if (permission !== "granted") return;
    return startMealReminders(profile); // stops when you leave the page
  }, [permission, profile]);

  // total uses whichever option the user picked
  const total = MEAL_TYPES.reduce((sum, [t]) => {
    if (cheat && t === "dinner") return sum;
    const options = [plan[t].main, ...plan[t].alternatives];
    return sum + (options[choice[t]]?.calories || 0);
  }, 0);
  const target = getCalorieTarget(profile);
const remaining = target ? target - total : 0;
const snacks = target && !cheat && remaining >= 100 ? suggestSnacks(profile, remaining) : [];

  const today = new Date().toLocaleDateString(undefined, {
    weekday: "long", day: "numeric", month: "long",
  });

  return (
    <div>
      <div className="plan-header">
  <div>
    <h1>Hi, {profile.name} 👋</h1>
    <p className="subtitle">{today} · Goal: {profile.conditions.join(", ")}</p>
    {streak > 0 && <span className="streak">🔥 {streak}-day streak</span>}
  </div>
  <div className="header-actions">
    <button className="secondary" onClick={onOpenProgress}>📈 Progress</button>
    <button className="secondary" onClick={onOpenSettings}>⚙️ Settings</button>
  </div>
</div>

      <div className="stats">
        <div className="stat stat-total">
  <span className="stat-label">Today</span>
  <span className="stat-value">{total}</span>
  <span className="stat-unit">
    {target ? `of ${target} kcal` : "kcal"}{cheat && " + treat"}
  </span>
  {target && (
    <div className="target-bar">
      <div style={{ width: `${Math.min(100, (total / target) * 100)}%` }} />
    </div>
  )}
</div>
        {bmi && target ? (
          <>
            <div className="stat">
              <span className="stat-label">Weight</span>
              <span className="stat-value">{profile.weight}</span>
              <span className="stat-unit">kg</span>
            </div>
            <div className="stat">
              <span className="stat-label">Height</span>
              <span className="stat-value">{profile.height}</span>
              <span className="stat-unit">cm</span>
            </div>
            <div className={`stat stat-bmi ${bmiInfo.tone}`}>
              <span className="stat-label">BMI</span>
              <span className="stat-value">{bmi}</span>
              <span className="stat-unit">{bmiInfo.text}</span>
            </div>
          </>
        ) : (
          <button className="stat stat-missing" onClick={onOpenSettings}>
            ➕ Add your age, sex & activity in Settings
          </button>
        )}
      </div>

      <div className="reminders">
        {permission === "granted" && (
          <>
            <span>🔔 Meal reminders are on</span>
            <button onClick={() => sendTestNotification(profile)}>Send test</button>
          </>
        )}
        {permission === "default" && (
          <button onClick={async () => setPermission(await askPermission())}>
            🔔 Turn on meal reminders
          </button>
        )}
        {permission === "denied" && (
          <span>Notifications are blocked. Allow them in your browser's site settings (🔒 icon by the address bar).</span>
        )}
        {permission === "unsupported" && <span>This browser doesn't support notifications.</span>}
      </div>

      {cheat && (
        <div className="cheat-banner">
          🎉 It's your cheat day! Breakfast and lunch stay healthy, dinner is your treat.
        </div>
      )}

      {snacks.length > 0 && (
  <div className="snack-box">
    <b>🍎 You're {remaining} kcal under your target.</b> Add a healthy snack:
    <ul>
      {snacks.map((s) => <li key={s.name}>{s.name} · {s.calories} kcal</li>)}
    </ul>
  </div>
)}
{target && remaining < -150 && !cheat && (
  <div className="over-box">
    ⚖️ Today's plan is {-remaining} kcal over your target. Try a lighter alternative for one meal.
  </div>
)}

      {MEAL_TYPES.map(([type, label]) =>
        cheat && type === "dinner" ? (
          <CheatCard key={type} profile={profile} time={mealTimes[type]}
            eaten={eatenToday.includes(type)}
            onToggleEaten={() => setProgress(toggleEaten(type))} />
        ) : (
          <MealCard
            key={type}
            type={type}
            label={label}
            time={mealTimes[type]}
            rec={plan[type]}
            selected={choice[type]}
            eaten={eatenToday.includes(type)}
onToggleEaten={() => setProgress(toggleEaten(type))}
            onSelect={(i) => setChoice({ ...choice, [type]: i })}
            conditions={profile.conditions}
          />
        )
      )}

      <p className="disclaimer">
        This app gives general suggestions, not medical advice.
        Talk to a doctor or dietitian about your health condition.
      </p>
    </div>
  );
}
