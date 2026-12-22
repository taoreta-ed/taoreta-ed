import { createContext, useContext, useMemo, useSyncExternalStore } from 'react';
import { initTheme } from '@misty-ds/tokens/theme';
import { THEME_STORAGE_KEY } from './storageKey';

const listeners = new Set();

// Misty sigue al sistema hasta que la persona elige un tema y guarda la elección.
// Se crea una sola vez, fuera de React, porque initTheme() no tiene limpieza.
const controller = initTheme({
  storageKey: THEME_STORAGE_KEY,
  onChange: () => listeners.forEach((notify) => notify()),
});

const subscribe = (notify) => {
  listeners.add(notify);
  return () => listeners.delete(notify);
};

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const theme = useSyncExternalStore(subscribe, () => controller.theme);

  // forced: el navegador oscurece la página por su cuenta y el tema no se puede cambiar.
  const value = useMemo(() => ({ theme, toggleTheme: controller.toggle, forced: controller.forced }), [theme]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme debe usarse dentro de <ThemeProvider>');
  return ctx;
}
