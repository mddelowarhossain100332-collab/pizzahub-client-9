"use client";
import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

export default function DarkToggle() {
  const [dark, setDark] = useState(false);
  useEffect(() => { setDark(localStorage.getItem("theme") === "dark"); }, []);
  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);
  return <button onClick={() => setDark(!dark)} aria-label="Toggle dark mode" className="rounded-full p-2 hover:bg-orange-100">{dark ? <Sun size={18} /> : <Moon size={18} />}</button>;
}
