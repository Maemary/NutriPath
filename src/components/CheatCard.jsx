import { cheatFoodsList, cheatWarning } from "../utils/cheatDay";

export default function CheatCard({ profile, time, eaten, onToggleEaten }) {
  const foods = cheatFoodsList(profile);
  const warning = cheatWarning(profile);

  return (
    <div className="meal-card cheat-card">
      <div className="meal-header">
        <h3>Dinner · Cheat meal 🎉</h3>
        <span>{time}</span>
      </div>
      <h2>Treat yourself!</h2>
      {foods.length
        ? <p>Your favourites: <b>{foods.join(", ")}</b></p>
        : <p>Enjoy something you love today.</p>}
      <ul>
        <li>Have one moderate portion, not a whole day of treats.</li>
        <li>Drink water and keep your other meals healthy.</li>
        <li>Back on plan tomorrow. One meal won't undo your progress.</li>
      </ul>
      {warning && <p className="warning">⚠️ {warning}</p>}
      <button className={`eaten-btn ${eaten ? "done" : ""}`} onClick={onToggleEaten}>
        {eaten ? "✓ Eaten" : "Mark as eaten"}
      </button>
    </div>
  );
}