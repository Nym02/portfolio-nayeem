"use client";

import { useEffect } from "react";

export default function ThemePersistence() {
  useEffect(() => {
    const input = document.querySelector<HTMLInputElement>("#dark-mode");
    if (!input) return;

    input.checked = document.documentElement.dataset.theme !== "light";

    function updateTheme() {
      const theme = input!.checked ? "dark" : "light";
      document.documentElement.dataset.theme = theme;
      try {
        localStorage.setItem("theme", theme);
      } catch {
        // The toggle still works when storage is unavailable.
      }
    }

    input.addEventListener("change", updateTheme);
    return () => input.removeEventListener("change", updateTheme);
  }, []);

  return null;
}
