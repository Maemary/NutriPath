import { useState } from "react";
import { CONDITIONS, ALLERGIES, FOODS, DAYS } from "../data/options";
import { isValidWeight, isValidHeight, toggleFood } from "../utils/body";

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
          {item}
        </label>
      ))}
    </div>
  );
}

export function BodyFields({ data, onChange }) {
  return (
    <div className="body-fields">
      <label>
        Current weight (kg)
        <input type="number" inputMode="decimal" min="20" max="350" placeholder="e.g. 70"
          value={data.weight} onChange={(e) => onChange({ ...data, weight: e.target.value })} />
      </label>
      <label>
        Height (cm)
        <input type="number" inputMode="decimal" min="50" max="250" placeholder="e.g. 165"
          value={data.height} onChange={(e) => onChange({ ...data, height: e.target.value })} />
      </label>
    </div>
  );
}

const LAST_STEP = 7;

export default function Onboarding({ onFinish }) {
  const [step, setStep] = useState(1);
  const [profile, setProfile] = useState({
    name: "", weight: "", height: "", conditions: [], likes: [], dislikes: [],
    allergies: [], cheatFoods: "", cheatDay: "",
  });

  const toggle = (field, item) => setProfile((p) => toggleFood(p, field, item));

  // steps that need an answer before moving on
  const canContinue =
    (step !== 1 || profile.name.trim() !== "") &&
    (step !== 2 || (isValidWeight(profile.weight) && isValidHeight(profile.height))) &&
    (step !== 3 || profile.conditions.length > 0);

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
          <h2>Your current weight and height</h2>
          <p className="hint">Used to work out your BMI. You can update it any time in Settings.</p>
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
          <CheckList items={FOODS} selected={profile.likes}
            onToggle={(i) => toggle("likes", i)} />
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
            placeholder="e.g. pizza, ice cream, jollof rice"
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
