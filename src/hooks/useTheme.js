import { useCallback, useEffect, useState } from 'react';

const STORAGE_KEY = 'hh-theme';

function getInitialTheme() {
  if (typeof window === 'undefined') return 'light';
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === 'light' || stored === 'dark') return stored;
  } catch {
    /* localStorage unavailable (private mode) */
  }
  // Dark Lavender is the default identity; only an explicit choice
  // saved by the theme toggle overrides it.
  return 'dark';
}

/**
 * useTheme — light/dark theme with localStorage persistence.
 * The current theme lives on <html data-theme="…"> so CSS variables apply.
 */
export default function useTheme() {
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      window.localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      /* ignore */
    }
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((t) => (t === 'dark' ? 'light' : 'dark'));
  }, []);

  return { theme, toggleTheme };
}
