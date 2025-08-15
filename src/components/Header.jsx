import { logoDark, logoLight } from "../utils/images";
import ThemeToggle from "./ThemeToggle";
import { StyledHeader, Logo } from "./styles/Header.styled";
export default function Header({ theme, setTheme }) {
  return (
    <StyledHeader>
      <Logo src={theme == "light" ? logoLight : logoDark} alt="Logo" />
      <ThemeToggle theme={theme} setTheme={setTheme}></ThemeToggle>
    </StyledHeader>
  );
}
