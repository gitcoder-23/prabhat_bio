"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "./ThemeProvider";

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
      className="glass-surface glossy-sheen inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-semibold text-slate-700 transition-transform hover:scale-105 dark:text-slate-200 cursor-pointer"
    >
      {theme === "dark" ? (
        <>
          <Sun className="h-4 w-4 text-amber-400" />
          <span>Light</span>
        </>
      ) : (
        <>
          <Moon className="h-4 w-4 text-indigo-600" />
          <span>Dark</span>
        </>
      )}
    </button>
  );
}
