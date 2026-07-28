import { useEffect, useState } from "react";

function getInitialTheme() {
  const savedTheme =
    localStorage.getItem("quiz-theme");

  if (savedTheme === "dark") {
    return true;
  }

  if (savedTheme === "light") {
    return false;
  }

  return window.matchMedia(
    "(prefers-color-scheme: dark)",
  ).matches;
}

function useTheme() {
  const [darkMode, setDarkMode] =
    useState(getInitialTheme);

  useEffect(() => {
    const root =
      document.documentElement;

    root.classList.toggle(
      "dark",
      darkMode,
    );

    localStorage.setItem(
      "quiz-theme",
      darkMode ? "dark" : "light",
    );
  }, [darkMode]);

  const toggleTheme = () => {
    setDarkMode((previous) => !previous);
  };

  return {
    darkMode,
    setDarkMode,
    toggleTheme,
  };
}

export default useTheme;