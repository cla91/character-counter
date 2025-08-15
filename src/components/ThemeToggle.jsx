import { iconMoon, iconSun } from "../utils/images";
import { setThemeToLocal } from "../utils/handleTheme";
import { use, useEffect } from "react";
import { StyledThemeToggle } from "./styles/ThemeToggle.styled";

export default function ThemeToggle({ theme, setTheme }) {
  function handleClick() {
    theme == "light" ? setTheme("dark") : setTheme("light");
  }
  useEffect(() => {
    setThemeToLocal(theme);
  }, [theme]);
  return (
    <StyledThemeToggle
      onClick={handleClick}
      aria-label={`Switch to ${theme == "light" ? "Dark" : "Light"} mode`}
      aria-pressed={theme == "light" ? false : true}
    >
      <img src={theme == "light" ? iconMoon : iconSun} alt="" />
    </StyledThemeToggle>
  );
}
