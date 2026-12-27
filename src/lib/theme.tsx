import * as React from "react";

export type ThemeChoice = "light" | "dark";

type ThemeContextValue = {
  theme: ThemeChoice;
  setTheme: (theme: ThemeChoice) => void;
  toggle: () => void;
};

const ThemeContext = React.createContext<ThemeContextValue | null>(null);
const STORAGE_KEY = "ember-theme";

function preferred(): ThemeChoice {
  if (typeof window === "undefined") return "light";
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function apply(theme: ThemeChoice) {
  document.documentElement.classList.toggle("dark", theme === "dark");
}

function updateThemeColor(theme: ThemeChoice) {
  const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
  meta?.setAttribute("content", theme === "dark" ? "#141210" : "#f6f1e8");
}

function initialTheme(): ThemeChoice {
  if (typeof window === "undefined") return "light";
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "light" || stored === "dark") return stored;
  } catch {
    // Fall back to the system preference when storage is unavailable.
  }
  return preferred();
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = React.useState<ThemeChoice>(initialTheme);

  React.useLayoutEffect(() => {
    let stored: string | null = null;
    try {
      stored = window.localStorage.getItem(STORAGE_KEY);
    } catch {
      stored = null;
    }
    const next: ThemeChoice = stored === "light" || stored === "dark" ? stored : preferred();
    setThemeState(next);
    apply(next);
    updateThemeColor(next);
  }, []);

  const setTheme = React.useCallback((next: ThemeChoice) => {
    setThemeState(next);
    apply(next);
    updateThemeColor(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Theme remains usable when storage is unavailable.
    }
  }, []);

  const toggle = React.useCallback(() => {
    setTheme(theme === "dark" ? "light" : "dark");
  }, [setTheme, theme]);

  const value = React.useMemo(() => ({ theme, setTheme, toggle }), [theme, setTheme, toggle]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = React.useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
}
