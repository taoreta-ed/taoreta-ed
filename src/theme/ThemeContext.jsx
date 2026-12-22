import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

// El valor inicial lo pone el script en línea de index.html, que usa la misma clave.
const STORAGE_KEY = 'taoreta-theme';

const ThemeContext = createContext(null);

function readSaved() {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null; // localStorage puede no estar disponible (modo privado, etc.)
  }
}

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => (document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'));

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  // Sigue al sistema hasta que la persona elige un tema.
  useEffect(() => {
    const system = matchMedia('(prefers-color-scheme: dark)');
    const onChange = (event) => {
      if (!readSaved()) setTheme(event.matches ? 'dark' : 'light');
    };
    system.addEventListener('change', onChange);
    return () => system.removeEventListener('change', onChange);
  }, []);

  const toggleTheme = useCallback(() => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignorar si no se puede persistir
    }
  }, [theme]);

  const value = useMemo(() => ({ theme, toggleTheme }), [theme, toggleTheme]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme debe usarse dentro de <ThemeProvider>');
  return ctx;
}
