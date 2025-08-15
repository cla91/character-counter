export function getThemeFromLocal() {
  return window.localStorage.getItem("theme");
}

export function setThemeToLocal(value) {
  window.localStorage.setItem("theme", value);
}
export function getInitialTheme() {
  const localTheme = getThemeFromLocal();
  if (localTheme) {
    return localTheme;
  }
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}
