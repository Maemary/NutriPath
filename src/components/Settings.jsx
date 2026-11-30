import { useState } from "react";
import { CONDITIONS, ALLERGIES, FOODS, DAYS, MEAL_TIMES } from "../data/options";
import { CheckList, BodyFields } from "./Onboarding";
import { isValidWeight, isValidHeight, isValidAge, toggleFood } from "../utils/body";

const MEAL_LABELS = { breakfast: "Breakfast", lunch: "Lunch", dinner: "Dinner" };

export default function Settings({ profile, onSave, onCancel, onReset }) {
  // copy the profile so changes only apply when "Save" is clicked
  const [form, setForm] = useState({
    ...profile,
    weight: profile.weight ?? "",   // older profiles don't have these yet
    height: profile.height ?? "",
    age: profile.age ?? "",
sex: profile.sex ?? "",
activity: profile.activity ?? "",
    dislikes: profile.dislikes || [],
    mealTimes: { ...MEAL_TIMES, ...profile.mealTimes },
  });

  const toggle = (field, item) => setForm((f) => toggleFood(f, field, item));

  const setTime = (type, value) =>
    setForm((f) => ({ ...f, mealTimes: { ...f.mealTimes, [type]: value } }));

  const canSave =
    form.name.trim() !== "" &&
    form.conditions.length > 0 &&
    isValidWeight(form.weight) &&
    isValidHeight(form.height) &&
    isValidAge(form.age) && form.sex !== "" && form.activity !== "" &&
    Object.values(form.mealTimes).every((t) => t !== ""); // no empty meal times

  return (
    <div className="settings">
      <div className="settings-header">
        <h1>Settings</h1>
        <button className="secondary" onClick={onCancel}>Cancel</button>
      </div>

      <section>
        <h2>Name</h2>
        <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
      </section>

      <section>
        <h2>About you</h2>
        <BodyFields data={form} onChange={setForm} />
      </section>

      <section>
        <h2>Health goals</h2>
        <CheckList items={CONDITIONS} selected={form.conditions}
          onToggle={(i) => toggle("conditions", i)} />
      </section>

      <section>
        <h2>Foods you like</h2>
        <CheckList items={FOODS} selected={form.likes}
          onToggle={(i) => toggle("likes", i)} />
      </section>

      <section>
        <h2>Foods you don't like</h2>
        <CheckList items={FOODS} selected={form.dislikes} variant="dislike"
          onToggle={(i) => toggle("dislikes", i)} />
      </section>

      <section>
        <h2>Allergies</h2>
        <CheckList items={ALLERGIES} selected={form.allergies} variant="dislike"
          onToggle={(i) => toggle("allergies", i)} />
      </section>

      <section>
        <h2>Cheat day</h2>
        <input
          placeholder="e.g. pizza, ice cream, jollof rice"
          value={form.cheatFoods}
          onChange={(e) => setForm({ ...form, cheatFoods: e.target.value })}
        />
        <select value={form.cheatDay || ""}
          onChange={(e) => setForm({ ...form, cheatDay: e.target.value })}>
          <option value="">No cheat day</option>
          {DAYS.map((d) => <option key={d}>{d}</option>)}
        </select>
      </section>

      <section>
        <h2>Meal times</h2>
        {Object.keys(MEAL_LABELS).map((type) => (
          <label key={type} className="time-row">
            {MEAL_LABELS[type]}
            <input type="time" value={form.mealTimes[type]}
              onChange={(e) => setTime(type, e.target.value)} />
          </label>
        ))}
      </section>

      {!canSave && (
        <p className="warning">Please enter your name, a valid weight (20–350 kg) and height (50–250 cm), pick at least one health goal and fill in all meal times.</p>
      )}
      <div className="buttons">
        <button disabled={!canSave} onClick={() => onSave(form)}>Save changes</button>
      </div>

      <section className="danger-zone">
        <h2>Reset</h2>
        <p>Delete your profile and start again from the beginning.</p>
        <button className="danger-btn"
          onClick={() => { if (confirm("Delete your profile and start again?")) onReset(); }}>
          Reset profile
        </button>
      </section>
    </div>
  );
}