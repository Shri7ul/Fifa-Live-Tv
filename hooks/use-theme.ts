"use client";

import { useCallback, useEffect } from "react";
import { useLocalStorage } from "@/hooks/use-local-storage";

export type ThemeMode = "dark" | "light";

export function useTheme() {
  const [theme, setTheme] = useLocalStorage<ThemeMode>("pulse-theme", "dark");

  useEffect(() => {
    document.documentElement.classList.toggle("light", theme === "light");
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((currentTheme) => (currentTheme === "dark" ? "light" : "dark"));
  }, [setTheme]);

  return { theme, toggleTheme };
}
