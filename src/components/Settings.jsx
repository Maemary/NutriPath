import { useState } from "react";
import { CONDITIONS, ALLERGIES, FOODS, DAYS, MEAL_TIMES } from "../data/options";
import { CheckList, BodyFields, FoodGroupPicker, LIKES_HINT } from "./Onboarding";
import { isValidWeight, isValidHeight, isValidAge, toggleFood, hasEnoughLikes } from "../utils/body";
import { exportData, importData } from "../utils/backup";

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

  const [backupMsg, setBackupMsg] = useState("");

const handleImport = async (e) => {
  const file = e.target.files[0];
  e.target.value = ""; // so choosing the same file again still works
  if (!file) return;
  if (!confirm("Restore this backup? It will replace your current profile and progress on this device.")) return;
  try {
    await importData(file);
    window.location.reload(); // reload so every part of the app reads the restored data
  } catch (err) {
    setBackupMsg(err.message);
  }
};

  const toggle = (field, item) => setForm((f) => toggleFood(f, field, item));

  const setTime = (type, value) =>
    setForm((f) => ({ ...f, mealTimes: { ...f.mealTimes, [type]: value } }));

  // list exactly what still needs fixing, so the user knows why Save is greyed out
  const problems = [];
  if (form.name.trim() === "") problems.push("enter your name");
  if (!isValidWeight(form.weight)) problems.push("enter a weight between 20 and 350 kg");
  if (!isValidHeight(form.height)) problems.push("enter a height between 50 and 250 cm");
  if (!isValidAge(form.age)) problems.push("enter an age between 13 and 100");
  if (form.sex === "") problems.push("choose your sex");
  if (form.activity === "") problems.push("choose how active you are");
  if (form.conditions.length === 0) problems.push("pick at least one health goal");
  if (!hasEnoughLikes(form.likes)) problems.push("like at least 2 carbs, 2 proteins and 1 fruit or vegetable");
  if (Object.values(form.mealTimes).some((t) => t === "")) problems.push("fill in all meal times");
  const canSave = problems.length === 0;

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
        <p className="hint">{LIKES_HINT}</p>
        <FoodGroupPicker selected={form.likes} onToggle={(i) => toggle("likes", i)} />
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
          placeholder="e.g. suya, puff-puff, small chops, party jollof"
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
        <div className="warning">
          To save, please:
          <ul>{problems.map((p) => <li key={p}>{p}</li>)}</ul>
        </div>
      )}
      <div className="buttons">
        <button disabled={!canSave} onClick={() => onSave(form)}>Save changes</button>
      </div>

      <section>
  <h2>Backup</h2>
  <p className="hint">
    Your data is only saved on this device. Download a backup to keep it safe,
    or to move NutriPath to a new phone.
  </p>
  <div className="buttons">
    <button className="secondary" onClick={exportData}>⬇️ Download backup</button>
    <label className="secondary file-btn">
      ⬆️ Restore from backup
      <input type="file" accept=".json,application/json" hidden onChange={handleImport} />
    </label>
  </div>
  {backupMsg && <p className="warning">{backupMsg}</p>}
</section>

      <section className="danger-zone">
        <h2>Reset</h2>
        <p>Delete your profile and start again from the beginning. Download a backup first if you might want your data back.</p>
        <button className="danger-btn"
          onClick={() => { if (confirm("Delete your profile and start again?")) onReset(); }}>
          Reset profile
        </button>
      </section>
    </div>
  );
}