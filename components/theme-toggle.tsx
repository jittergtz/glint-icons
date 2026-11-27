"use client";

import { GlintIcon } from "./icons";

export function ThemeToggle() {
  function toggleTheme() {
    const root = document.documentElement;
    const theme = root.dataset.theme === "light" ? "dark" : "light";
    root.dataset.theme = theme;

    try {
      localStorage.setItem("glint-theme", theme);
    } catch {
      // The current page can still switch themes when storage is unavailable.
    }
  }

  return (
    <button type="button" className="theme-toggle" onClick={toggleTheme}>
      <span className="theme-to-light">
        <GlintIcon name="Sun" size={15} />
        <span className="sr-only">Switch to light mode</span>
      </span>
      <span className="theme-to-dark">
        <GlintIcon name="Moon" size={15} />
        <span className="sr-only">Switch to dark mode</span>
      </span>
    </button>
  );
}
