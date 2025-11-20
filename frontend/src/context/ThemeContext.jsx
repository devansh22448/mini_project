import React, { createContext, useContext, useEffect, useState } from 'react';

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  // Force dark mode only
  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.add('dark');
    try {
      localStorage.setItem('theme', 'dark');
    } catch (e) {
      // ignore
    }
  }, []);

  const theme = 'dark';

  return <ThemeContext.Provider value={{ theme }}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  return useContext(ThemeContext);
}

export default ThemeContext;
