import { $ } from "./dom.js";

const colors = { light: "#F3EFE7", dark: "#13120F" };

function apply(theme, button) {
  document.documentElement.dataset.theme = theme;
  $('meta[name="theme-color"]').setAttribute("content", colors[theme]);
  button.setAttribute("aria-label", theme === "dark" ? "Switch to light theme" : "Switch to dark theme");
}

export function initTheme() {
  const button = $("[data-theme-toggle]");
  if (!button) return;
  apply(document.documentElement.dataset.theme, button);
  button.addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    localStorage.setItem("theme", next);
    apply(next, button);
  });
}
