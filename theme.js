// light/dark switch. starts in light mode, and remembers what the visitor picks.
const root = document.documentElement;
root.dataset.theme = localStorage.theme || "light";

function toggleTheme() {
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
  localStorage.theme = root.dataset.theme;
}
