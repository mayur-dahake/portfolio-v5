import { useState, useEffect } from "react";

const THEME_STORAGE_KEY = "portfolio-theme";

/**
 * Persisted dark/light mode state shared across all pages.
 * Defaults to dark mode and syncs the root `.dark` class and theme-color meta tag.
 */
export function useTheme() {
  const [darkMode, setDarkMode] = useState(() => {
    if (typeof window === "undefined") return true;
    const saved =
      localStorage.getItem(THEME_STORAGE_KEY) ?? localStorage.getItem("theme");
    return saved ? saved === "dark" : true;
  });

  useEffect(() => {
    localStorage.setItem(THEME_STORAGE_KEY, darkMode ? "dark" : "light");
    localStorage.removeItem("theme");
    document.documentElement.classList.toggle("dark", darkMode);

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute("content", darkMode ? "#141415" : "#fafafa");
    }
  }, [darkMode]);

  return [darkMode, setDarkMode];
}
