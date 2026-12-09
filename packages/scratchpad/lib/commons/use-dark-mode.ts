import { useEffect } from "react";

import { useCookie } from "./use-cookie";

const COOKIE_KEY = "dark-theme";
const DARKMODE_CLASS = "dark";

export function useDarkMode(initialValue = false): [boolean, () => void] {
  const [cookieValue, setCookieValue] = useCookie(COOKIE_KEY);

  const prefersDark =
    globalThis.matchMedia?.("(prefers-color-scheme: dark)").matches ??
    initialValue;
  const isDarkMode = cookieValue ? cookieValue === "true" : prefersDark;

  useEffect(() => {
    document.documentElement.classList.toggle(DARKMODE_CLASS, isDarkMode);
  }, [isDarkMode]);

  const toggleDarkMode = () => {
    setCookieValue(String(!isDarkMode), { expires: 30 });
  };

  return [isDarkMode, toggleDarkMode];
}
