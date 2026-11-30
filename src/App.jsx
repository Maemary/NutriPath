import { useState } from "react";
import Onboarding from "./components/Onboarding";
import TodayPlan from "./components/TodayPlan";
import Settings from "./components/Settings";
import { TipsPanel, FaqPanel } from "./components/SidePanels";
import ThemeToggle from "./components/ThemeToggle";

export default function App() {
  const [profile, setProfile] = useState(
    () => JSON.parse(localStorage.getItem("profile")) || null
  );
  const [page, setPage] = useState("plan"); // "plan" | "settings"

  const save = (data) => {
    localStorage.setItem("profile", JSON.stringify(data));
    setProfile(data);
    setPage("plan");
  };

  const reset = () => {
    localStorage.removeItem("profile");
    localStorage.removeItem("notified");
    setProfile(null);
    setPage("plan");
  };

  let main;
  if (!profile) {
    main = <Onboarding onFinish={save} />;
  } else if (page === "settings") {
    main = <Settings profile={profile} onSave={save}
      onCancel={() => setPage("plan")} onReset={reset} />;
  } else {
    main = <TodayPlan profile={profile} onOpenSettings={() => setPage("settings")} />;
  }

  // tips & facts on the left, main content in the middle, FAQs on the right
  return (
    <div className="layout">
      <TipsPanel profile={profile} />
      <main className="app">
        <header className="brand">
          <img src="/favicon.svg" alt="" width="28" height="28" />
          <span className="brand-text">NutriPath</span>
        </header>
        {main}
      </main>
      <FaqPanel />
      <ThemeToggle />
    </div>
  );
}