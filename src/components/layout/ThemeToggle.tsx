'use client';

import { useEffect, useState } from "react";

type Theme = "light" | "dark";

const themes: Theme[] = ["light", "dark"];

function getPreferredTheme(): Theme {
  if (typeof window === "undefined") {
    return "dark";
  }

  const storedTheme = localStorage.getItem("effipm-theme");
  if (storedTheme === "light" || storedTheme === "dark") {
    return storedTheme;
  }

  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  localStorage.setItem("effipm-theme", theme);
}

export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>(getPreferredTheme);

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  return (
    <div className="inline-flex items-center gap-1 rounded-full border border-border bg-surface p-1 shadow-soft">
      {themes.map((option) => {
        const isActive = option === theme;

        return (
          <button
            key={option}
            type="button"
            onClick={() => {
              setTheme(option);
              applyTheme(option);
            }}
            className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
              isActive
                ? "bg-[var(--foreground)] text-[var(--background)]"
                : "text-muted hover:text-foreground"
            }`}
            aria-pressed={isActive}
          >
            {option === "light" ? "Light" : "Dark"}
          </button>
        );
      })}
    </div>
  );
}
