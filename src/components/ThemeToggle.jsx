import { Moon, Sun } from "lucide-react";

export function ThemeToggle({ light, onToggle }) {
  return <button className="icon-button" aria-label={light ? "Switch to dark theme" : "Switch to light theme"} onClick={onToggle}>
    {light ? <Moon size={19}/> : <Sun size={20}/>}
  </button>
}