'use client';

import {
  createContext,
  useContext,
  useCallback,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from 'react';

type Theme = 'light' | 'dark';

interface ThemeContextValue {
  theme: Theme;
  toggleTheme: () => void;
}

const THEME_STORAGE_KEY = 'speedometer-theme';
const THEME_EVENT = 'speedometer-theme-change';

const ThemeContext = createContext<ThemeContextValue>({
  theme: 'dark',
  toggleTheme: () => {},
});

function readThemeFromClient(): Theme {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') {
      return saved;
    }
    if (window.matchMedia('(prefers-color-scheme: light)').matches) {
      return 'light';
    }
  } catch {
    // Ignore storage errors
  }
  return 'dark';
}

function subscribeTheme(callback: () => void): () => void {
  const handleStorage = (e: StorageEvent) => {
    if (e.key === THEME_STORAGE_KEY) callback();
  };
  const handleCustom = () => callback();
  const media = window.matchMedia('(prefers-color-scheme: light)');
  const handleMedia = () => {
    try {
      if (!localStorage.getItem(THEME_STORAGE_KEY)) {
        const next = media.matches ? 'light' : 'dark';
        document.documentElement.classList.toggle('dark', next === 'dark');
        callback();
      }
    } catch {
      // Ignore
    }
  };

  window.addEventListener('storage', handleStorage);
  window.addEventListener(THEME_EVENT, handleCustom);
  media.addEventListener('change', handleMedia);

  return () => {
    window.removeEventListener('storage', handleStorage);
    window.removeEventListener(THEME_EVENT, handleCustom);
    media.removeEventListener('change', handleMedia);
  };
}

function getServerThemeSnapshot(): Theme {
  return 'dark';
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const theme = useSyncExternalStore(
    subscribeTheme,
    readThemeFromClient,
    getServerThemeSnapshot
  );

  const toggleTheme = useCallback(() => {
    const current = readThemeFromClient();
    const nextTheme: Theme = current === 'dark' ? 'light' : 'dark';
    try {
      localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
    } catch {
      // Ignore storage errors
    }
    document.documentElement.classList.toggle('dark', nextTheme === 'dark');
    window.dispatchEvent(new Event(THEME_EVENT));
  }, []);

  const contextValue = useMemo(() => ({ theme, toggleTheme }), [theme, toggleTheme]);

  return (
    <ThemeContext.Provider value={contextValue}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
