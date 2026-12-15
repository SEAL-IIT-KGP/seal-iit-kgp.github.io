'use client';
import { createContext, useContext, useEffect } from 'react';

const ThemeCtx = createContext({ theme: 'dark', toggle: () => {} });

export function ThemeProvider({ children }) {
  useEffect(() => {
    localStorage.setItem('seal-theme', 'dark');
    document.documentElement.classList.add('dark');
  }, []);

  return <ThemeCtx.Provider value={{ theme: 'dark', toggle: () => {} }}>{children}</ThemeCtx.Provider>;
}

export const useTheme = () => useContext(ThemeCtx);
