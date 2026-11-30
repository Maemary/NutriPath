import { useState } from "react";
import { CONDITIONS, ALLERGIES, FOODS, FOOD_GROUPS, DAYS, ACTIVITY_LEVELS, ICONS, FOOD_NAMES } from "../data/options";
import { isValidWeight, isValidHeight, isValidAge, toggleFood, hasEnoughLikes } from "../utils/body";

export const LIKES_HINT =
  "Please pick at least 5 foods: 2 or more carbs, 2 or more proteins and at least 1 fruit or vegetable, so we can build balanced meals for you.";

// "Foods you like", split into groups, each with a live count of how many are picked
export function FoodGroupPicker({ selected, onToggle }) {
  return (
    <div className="food-groups">
      {FOOD_GROUPS.map((g) => {
        const count = g.items.filter((i) => selected.includes(i)).length;
        const ok = count >= g.min;
        return (
          <div key={g.name} className="food-group">
            <div className="food-group-header">
              <h3>{g.name} <span className="why">{g.why}</span></h3>
              <span className={`need ${ok ? "ok" : ""}`}>
                {ok ? "✓ " : ""}{count} picked · at least {g.min}
              </span>
            </div>
            <CheckList items={g.items} selected={selected} onToggle={onToggle} />
          </div>
        );
      })}
    </div>
  );
}


export function CheckList({ items, selected, onToggle, variant }) {
  return (
    <div className={`checklist ${variant || ""}`}>
      {items.map((item) => (
        <label key={item}>
          <input
            type="checkbox"
            checked={selected.includes(item)}
            onChange={() => onToggle(item)}
          />
          {ICONS[item] && <span className="item-icon" aria-hidden="true">{ICONS[item]}</span>}
          {FOOD_NAMES[item] || item}
        </label>
      ))}
    </div>
  );
}

export function BodyFields({ data, onChange }) {
  const set = (field) => (e) => onChange({ ...data, [field]: e.target.value });

  return (
    <div className="body-fields">
      <label>
        Current weight (kg)
        <input type="number" inputMode="decimal" min="20" max="350" placeholder="e.g. 70"
          value={data.weight} onChange={set("weight")} />
      </label>
      <label>
        Height (cm)
        <input type="number" inputMode="decimal" min="50" max="250" placeholder="e.g. 165"
          value={data.height} onChange={set("height")} />
      </label>
      <label>
        Age
        <input type="number" inputMode="numeric" min="13" max="100" placeholder="e.g. 28"
          value={data.age} onChange={set("age")} />
      </label>
      <label>
        Sex (used for the calorie formula)
        <select value={data.sex} onChange={set("sex")}>
          <option value="">Choose…</option>
          <option value="female">Female</option>
          <option value="male">Male</option>
        </select>
      </label>
      <label className="full">
        How active are you?
        <select value={data.activity} onChange={set("activity")}>
          <option value="">Choose…</option>
          {ACTIVITY_LEVELS.map((l) => <option key={l.id} value={l.id}>{l.label}</option>)}
        </select>
      </label>
    </div>
  );
}
const LAST_STEP = 7;

export default function Onboarding({ onFinish }) {
  const [step, setStep] = useState(1);
  const [profile, setProfile] = useState({
    name: "", weight: "", height: "", age: "", sex: "", activity: "", conditions: [], likes: [], dislikes: [],
    allergies: [], cheatFoods: "", cheatDay: "",
  });

  const toggle = (field, item) => setProfile((p) => toggleFood(p, field, item));

  // steps that need an answer before moving on
  const canContinue =
    (step !== 1 || profile.name.trim() !== "") &&
    (step !== 2 || (isValidWeight(profile.weight) && isValidHeight(profile.height) &&
  isValidAge(profile.age) && profile.sex && profile.activity)) &&
    (step !== 3 || profile.conditions.length > 0) &&
    (step !== 4 || hasEnoughLikes(profile.likes));

  return (
    <div className="onboarding">
      <div className="progress">
        <div className="progress-bar" style={{ width: `${(step / LAST_STEP) * 100}%` }} />
      </div>
      <p className="step-count">Step {step} of {LAST_STEP}</p>

      {step === 1 && (
        <>
          <h1 className="welcome">Welcome to <span className="brand-text">NutriPath</span> 🌿</h1>
          <p className="hint">A few quick questions and we'll build meal plans around your health goals.</p>
          <h2>What's your name?</h2>
          <input
            value={profile.name}
            onChange={(e) => setProfile({ ...profile, name: e.target.value })}
          />
        </>
      )}
      {step === 2 && (
        <>
        <h2>About you</h2>
<p className="hint">Used to work out your BMI and daily calorie target. You can change it any time in Settings.</p>
          <BodyFields data={profile} onChange={setProfile} />
        </>
      )}
      {step === 3 && (
        <>
          <h2>Why are you using this app?</h2>
          <CheckList items={CONDITIONS} selected={profile.conditions}
            onToggle={(i) => toggle("conditions", i)} />
        </>
      )}
      {step === 4 && (
        <>
          <h2>What do you like eating?</h2>
          <p className="hint">{LIKES_HINT}</p>
          <FoodGroupPicker selected={profile.likes} onToggle={(i) => toggle("likes", i)} />
        </>
      )}
      {step === 5 && (
        <>
          <h2>Anything you don't like?</h2>
          <p className="hint">Meals with these foods won't be recommended to you.</p>
          <CheckList items={FOODS.filter((f) => !profile.likes.includes(f))}
            selected={profile.dislikes} variant="dislike"
            onToggle={(i) => toggle("dislikes", i)} />
        </>
      )}
      {step === 6 && (
        <>
          <h2>Any allergies?</h2>
          <CheckList items={ALLERGIES} selected={profile.allergies} variant="dislike"
            onToggle={(i) => toggle("allergies", i)} />
        </>
      )}
      {step === 7 && (
        <>
          <h2>What would you like on cheat days?</h2>
          <input
            placeholder="e.g. suya, puff-puff, small chops, party jollof"
            value={profile.cheatFoods}
            onChange={(e) => setProfile({ ...profile, cheatFoods: e.target.value })}
          />
          <h2>Which day is your cheat day?</h2>
          <select
            value={profile.cheatDay}
            onChange={(e) => setProfile({ ...profile, cheatDay: e.target.value })}
          >
            <option value="">No cheat day</option>
            {DAYS.map((d) => <option key={d}>{d}</option>)}
          </select>
        </>
      )}

      <div className="buttons">
        {step > 1 && <button className="secondary" onClick={() => setStep(step - 1)}>Back</button>}
        {step < LAST_STEP
          ? <button disabled={!canContinue} onClick={() => setStep(step + 1)}>Next</button>
          : <button onClick={() => onFinish(profile)}>Finish</button>}
      </div>
    </div>
  );
}
