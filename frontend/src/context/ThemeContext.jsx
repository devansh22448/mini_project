import React, { createContext, useContext, useEffect } from "react";

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("dark");
    try {
      localStorage.setItem("theme", "dark");
    } catch {}
    return () => {
      root.classList.remove("dark");
    };
  }, []);

  return (
    <ThemeContext.Provider value={{ theme: "dark" }}>
      <div className="w-full min-h-screen overflow-x-hidden">{children}</div>
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}

export default ThemeContext;
