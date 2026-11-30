export default function MealCard({ type, label, time, rec, selected, onSelect, conditions, eaten, onToggleEaten }) {
  if (!rec.main) {
    return (
      <div className={`meal-card meal-${type}`}>
        <h3>{label}</h3>
        <p>No meal found that fits your goals, allergies and dislikes. Try removing a dislike in Settings.</p>
      </div>
    );
  }

  const options = [rec.main, ...rec.alternatives];
  const meal = options[selected];
  const goodFor = meal.goodFor.filter((c) => conditions.includes(c));

  return (
    <div className={`meal-card meal-${type} ${eaten ? "eaten" : ""}`}>
      <div className="meal-header">
        <h3>{label}</h3>
        <span>{time}</span>
      </div>

      <h2>{meal.name}</h2>
      <span className="badge">{meal.category}</span>

      <p className="calories">{meal.calories} kcal</p>
      <div className="macros">
        <span className="chip protein">Protein {meal.protein}g</span>
        <span className="chip carbs">Carbs {meal.carbs}g</span>
        <span className="chip fat">Fat {meal.fat}g</span>
      </div>

      <div className="rich-in">
        <b>Rich in:</b>
        {meal.richIn.map((n) => <span key={n} className="tag">{n}</span>)}
      </div>
      {goodFor.length > 0 && (
        <p className="good-for">✔ Good for: {goodFor.join(", ")}</p>
      )}

      {options.length > 1 && (
        <div className="alternatives">
          <b>Alternatives:</b>
          {options.map((m, i) =>
            i !== selected && (
              <button key={m.id} onClick={() => onSelect(i)}>
                {m.name} · {m.calories} kcal
              </button>
            )
          )}
        </div>
      )}
      <button className={`eaten-btn ${eaten ? "done" : ""}`} onClick={onToggleEaten}>
  {eaten ? "✓ Eaten" : "Mark as eaten"}
</button>
    </div>
  );
}