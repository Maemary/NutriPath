import { useState } from "react";
import { TIPS, FACTS, FAQS, SWAPS, PORTIONS } from "../data/healthInfo";

// Left side: tips for the user's goals + a "fact of the day"
export function TipsPanel({ profile }) {
  // start on a different fact each day
  const [factIndex, setFactIndex] = useState(
    () => Math.floor(Date.now() / 86400000) % FACTS.length
  );

  const goals = profile?.conditions?.length ? profile.conditions : ["General healthy eating"];

  return (
    <aside className="side side-left">
      <div className="side-card fact-card">
        <h3>💡 Did you know?</h3>
        <p>{FACTS[factIndex]}</p>
        <button className="link-btn" onClick={() => setFactIndex((factIndex + 1) % FACTS.length)}>
          Another fact →
        </button>
      </div>

      <div className="side-card">
        <h3>🥗 Tips for you</h3>
        {goals.map((goal) => (
          <div key={goal} className="tip-group">
            <span className="tip-goal">{goal}</span>
            <ul>
              {(TIPS[goal] || []).map((tip) => <li key={tip}>{tip}</li>)}
            </ul>
          </div>
        ))}
      </div>

      <div className="side-card">
        <h3>🔄 Healthy swaps</h3>
        <ul className="swaps">
          {SWAPS.map((s) => (
            <li key={s.from}>
              <span className="swap-from">{s.from}</span>
              <span className="swap-arrow" aria-hidden="true">→</span>
              <span className="swap-to">{s.to}</span>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}

// Right side: FAQs (tap a question to open it)
export function FaqPanel() {
  return (
    <aside className="side side-right">
      <div className="side-card">
        <h3>❓ FAQs</h3>
        {FAQS.map(({ q, a }) => (
          <details key={q} className="faq">
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </div>

      <div className="side-card">
        <h3>🍽️ Portion guide</h3>
        <p>No scale? Use your hand. Per meal:</p>
        <ul className="portions">
          {PORTIONS.map((p) => (
            <li key={p.size}>
              <span className="portion-icon" aria-hidden="true">{p.icon}</span>
              <span><b>{p.size}</b>: {p.what}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="side-card move-card">
        <h3>🚶 Move more</h3>
        <p>
          Aim for 30 minutes of movement on most days. A brisk walk, dancing, house chores
          or taking the stairs all count, and 10 minutes at a time is fine.
        </p>
      </div>

      <div className="side-card water-card">
        <h3>💧 Stay hydrated</h3>
        <p>Aim for about 6–8 glasses of water a day (3–4 sachets of pure water), more if it's hot or you're active.</p>
      </div>
    </aside>
  );
}
