"use client";

import { Moon, Sun } from "lucide-react";

// Stateless on purpose: the <html> class is the single source of truth, and CSS
// (`dark:` variant) picks the icon. No context, no re-renders, no hydration mismatch.
export default function ThemeToggle() {
  const toggle = () => {
    const isDark = document.documentElement.classList.toggle("dark");
    try {
      localStorage.setItem("theme", isDark ? "dark" : "light");
    } catch {
      /* storage unavailable (private mode): the choice just won't persist */
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Switch between light and dark theme"
      className="flex h-10 w-10 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
    >
      <Sun size={19} aria-hidden="true" className="hidden dark:block" />
      <Moon size={19} aria-hidden="true" className="dark:hidden" />
    </button>
  );
}
