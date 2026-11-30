import { useState, useEffect } from "react";
import { getDailyPlan } from "../utils/recommend";
import { MEAL_TIMES } from "../data/options";
import MealCard from "./MealCard";
import CheatCard from "./CheatCard";
import { isCheatDay } from "../utils/cheatDay";
import { getBmi, bmiLabel } from "../utils/body";
import {
  askPermission, startMealReminders, sendTestNotification, notificationsSupported,
} from "../utils/notifications";

const MEAL_TYPES = [
  ["breakfast", "Breakfast"],
  ["lunch", "Lunch"],
  ["dinner", "Dinner"],
];

export default function TodayPlan({ profile, onOpenSettings }) {
  const plan = getDailyPlan(profile);
  const cheat = isCheatDay(profile);
  const mealTimes = { ...MEAL_TIMES, ...profile.mealTimes };
  const bmi = getBmi(profile);
  const bmiInfo = bmi && bmiLabel(bmi);

  const [choice, setChoice] = useState({ breakfast: 0, lunch: 0, dinner: 0 });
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

  const today = new Date().toLocaleDateString(undefined, {
    weekday: "long", day: "numeric", month: "long",
  });

  return (
    <div>
      <div className="plan-header">
        <div>
          <h1>Hi, {profile.name} 👋</h1>
          <p className="subtitle">{today} · Goal: {profile.conditions.join(", ")}</p>
        </div>
        <button className="secondary" onClick={onOpenSettings}>⚙️ Settings</button>
      </div>

      <div className="stats">
        <div className="stat stat-total">
          <span className="stat-label">Today</span>
          <span className="stat-value">{total}</span>
          <span className="stat-unit">kcal{cheat && " + treat"}</span>
        </div>
        {bmi ? (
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
            ➕ Add your weight & height in Settings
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

      {MEAL_TYPES.map(([type, label]) =>
        cheat && type === "dinner" ? (
          <CheatCard key={type} profile={profile} time={mealTimes[type]} />
        ) : (
          <MealCard
            key={type}
            type={type}
            label={label}
            time={mealTimes[type]}
            rec={plan[type]}
            selected={choice[type]}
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
