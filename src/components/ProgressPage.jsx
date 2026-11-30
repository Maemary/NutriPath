import { useState } from "react";
import { loadProgress, logWeight, syncWeight, getStreak, lastDays } from "../utils/progress";
import { isValidWeight } from "../utils/body";
import WeightChart from "./WeightChart";

export default function ProgressPage({ profile, onBack, onUpdateProfile }) {
  // make sure the current weight is in the log (for users from before this update)
  const [progress, setProgress] = useState(() => {
    syncWeight(profile);
    return loadProgress();
  });
  const [newWeight, setNewWeight] = useState("");

  const streak = getStreak(progress);
  const week = lastDays(progress, 7);
  const weekMeals = week.reduce((sum, d) => sum + d.count, 0);

  const { weights } = progress;
  const change = weights.length > 1
    ? Math.round((weights[weights.length - 1].kg - weights[0].kg) * 10) / 10
    : null;

  // green when the weight moves the way the user wants
  const wantsLoss = profile.conditions.includes("Weight loss");
  const wantsGain = profile.conditions.includes("Weight gain");
  let tone = "";
  if (change) {
    if (wantsLoss) tone = change < 0 ? "good" : "warn";
    if (wantsGain) tone = change > 0 ? "good" : "warn";
  }

  const save = () => {
    setProgress(logWeight(newWeight));
    onUpdateProfile({ ...profile, weight: newWeight }); // keeps BMI & calorie target up to date
    setNewWeight("");
  };

  return (
    <div className="progress-page">
      <div className="settings-header">
        <h1>📈 Your progress</h1>
        <button className="secondary" onClick={onBack}>← Back</button>
      </div>

      <div className="stats">
        <div className="stat stat-total">
          <span className="stat-label">Streak</span>
          <span className="stat-value">{streak} 🔥</span>
          <span className="stat-unit">days fully on plan</span>
        </div>
        <div className="stat">
          <span className="stat-label">This week</span>
          <span className="stat-value">{weekMeals}/21</span>
          <span className="stat-unit">meals eaten</span>
        </div>
        <div className={`stat stat-bmi ${tone}`}>
          <span className="stat-label">Change</span>
          <span className="stat-value">
            {change === null ? "–" : `${change > 0 ? "+" : ""}${change}`}
          </span>
          <span className="stat-unit">kg since you started</span>
        </div>
      </div>

      <section className="card">
        <h2>Last 7 days</h2>
        <div className="week">
          {week.map((d) => (
            <div key={d.key}>
              <div className="dots">
                {[0, 1, 2].map((i) => <span key={i} className={i < d.count ? "dot on" : "dot"} />)}
              </div>
              {d.label}
            </div>
          ))}
        </div>
      </section>

      <section className="card">
        <h2>Weight</h2>
        <WeightChart weights={weights} />
        <div className="log-weight">
          <input type="number" inputMode="decimal" min="20" max="350" placeholder="Today's weight (kg)"
            value={newWeight} onChange={(e) => setNewWeight(e.target.value)} />
          <button disabled={!isValidWeight(newWeight)} onClick={save}>Log weight</button>
        </div>
        <p className="hint log-hint">
          Weigh yourself at the same time of day, about once a week, for the most accurate trend.
        </p>
      </section>
    </div>
  );
}