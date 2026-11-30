import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { registerSW } from 'virtual:pwa-register'
import './index.css'
import App from './App.jsx'
import { checkMeals } from "./utils/checkMeals";

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

// Offline support. When a new version is published, the page reloads by itself
// so users never get stuck on an old copy.
registerSW({
  immediate: true,
  onRegisteredSW(swUrl, registration) {
    // installed apps can stay open for days, so look for updates every hour
    if (registration) setInterval(() => registration.update(), 60 * 60 * 1000);
  },
});

if (import.meta.env.DEV) checkMeals();
