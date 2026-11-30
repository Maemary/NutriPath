import { useState } from "react";
import Onboarding from "./components/Onboarding";
import TodayPlan from "./components/TodayPlan";
import Settings from "./components/Settings";
import { TipsPanel, FaqPanel } from "./components/SidePanels";
import ThemeToggle from "./components/ThemeToggle";
import ProgressPage from "./components/ProgressPage";
import { syncWeight } from "./utils/progress";


export default function App() {
  const [profile, setProfile] = useState(
    () => JSON.parse(localStorage.getItem("profile")) || null
  );
  const [page, setPage] = useState("plan"); // "plan" | "settings"

  const save = (data) => {
    syncWeight(data);
    localStorage.setItem("profile", JSON.stringify(data));
    setProfile(data);
    setPage("plan");
  };

  const updateProfile = (data) => {
  localStorage.setItem("profile", JSON.stringify(data));
  setProfile(data);
};

  const reset = () => {
    localStorage.removeItem("profile");
    localStorage.removeItem("notified");
    localStorage.removeItem("progress");
    setProfile(null);
    setPage("plan");
  };

  let main;
if (!profile) {
  main = <Onboarding onFinish={save} />;
} else if (page === "settings") {
  main = <Settings profile={profile} onSave={save}
    onCancel={() => setPage("plan")} onReset={reset} />;
} else if (page === "progress") {
  main = <ProgressPage profile={profile} onBack={() => setPage("plan")}
    onUpdateProfile={updateProfile} />;
} else {
  main = <TodayPlan profile={profile}
    onOpenSettings={() => setPage("settings")}
    onOpenProgress={() => setPage("progress")} />;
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