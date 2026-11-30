import { dateKey } from "./progress";

// What gets backed up (these are the localStorage keys the app uses)
const KEYS = ["profile", "progress", "theme"];
const APP = "NutriPath";
const VERSION = 1; // bump this if the backup format ever changes

// Save everything into a .json file the user downloads
export function exportData() {
  const data = {};
  KEYS.forEach((key) => {
    const value = localStorage.getItem(key);
    if (value !== null) {
      // "theme" is saved as plain text ("light"/"dark"), the others as JSON
      data[key] = key === "theme" ? value : JSON.parse(value);
    }
  });

  const backup = { app: APP, version: VERSION, exportedAt: new Date().toISOString(), data };

  // turn the data into a file and "click" a hidden download link
  const blob = new Blob([JSON.stringify(backup, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `nutripath-backup-${dateKey()}.json`;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000); // free the memory afterwards
}

// Read a backup file, check it's really ours, then put the data back
export async function importData(file) {
  let backup;
  try {
    backup = JSON.parse(await file.text());
  } catch {
    throw new Error("This file can't be read. Please choose a NutriPath backup file.");
  }

  const { profile, progress, theme } = backup?.data || {};
  const looksRight =
    backup?.app === APP &&
    profile &&
    typeof profile.name === "string" &&
    Array.isArray(profile.conditions);
  if (!looksRight) {
    throw new Error("This isn't a NutriPath backup file.");
  }
  if (backup.version > VERSION) {
    throw new Error("This backup is from a newer version of NutriPath. Update the app and try again.");
  }

  localStorage.setItem("profile", JSON.stringify(profile));
  if (progress) localStorage.setItem("progress", JSON.stringify(progress));
  else localStorage.removeItem("progress");
  if (theme === "light" || theme === "dark") localStorage.setItem("theme", theme);
  localStorage.removeItem("notified"); // let today's reminders work normally on this device
}