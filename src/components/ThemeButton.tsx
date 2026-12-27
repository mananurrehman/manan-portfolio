import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

export default function ThemeButton() {
  const [dark, setDark] = useState(() => document.documentElement.dataset.theme === "dark");
  const next = dark ? "light" : "dark";

  useEffect(() => {
    const preference = matchMedia("(prefers-color-scheme: dark)");
    function sync() {
      try { if (localStorage.getItem("portfolio-theme")) return; } catch { /* Session only */ }
      document.documentElement.dataset.theme = preference.matches ? "dark" : "light";
      setDark(preference.matches);
    }
    preference.addEventListener("change", sync);
    return () => preference.removeEventListener("change", sync);
  }, []);

  function change() {
    const apply = () => {
      document.documentElement.dataset.theme = next;
      setDark(!dark);
      try { localStorage.setItem("portfolio-theme", next); } catch { /* Storage may be disabled */ }
    };
    if (document.startViewTransition && !document.querySelector(".compact") && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document.startViewTransition(apply);
    } else apply();
  }

  const label = "Switch to " + next + " mode";
  return <button type="button" className="theme-toggle" onClick={change} aria-label={label} title={label}>
    {dark ? <Sun size={20}/> : <Moon size={19}/>}
  </button>;
}
