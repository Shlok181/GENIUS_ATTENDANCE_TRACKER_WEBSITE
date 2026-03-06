/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import GENIUS_ATTENDANCE_CALCULATOR_CORE from "./components/GENIUS_ATTENDANCE_CALCULATOR_CORE";
import { GENIUS_ATTENDANCE_CALCULATOR_INTERACTIVE_BG } from "./components/GENIUS_ATTENDANCE_CALCULATOR_INTERACTIVE_BG";
import { Moon, Sun } from "lucide-react";
import { GENIUS_ATTENDANCE_CALCULATOR_BUTTON } from "./components/ui/GENIUS_ATTENDANCE_CALCULATOR_BUTTON";

export default function GENIUS_ATTENDANCE_CALCULATOR() {
  const [loading, setLoading] = useState(true);
  const [isDarkMode, setIsDarkMode] = useState(true);

  useEffect(() => {
    try {
      const theme = localStorage.getItem("theme");
      if (theme === "light") {
        setIsDarkMode(false);
        document.documentElement.classList.remove("dark");
      } else {
        setIsDarkMode(true);
        document.documentElement.classList.add("dark");
      }
    } catch (e) {
      console.warn("localStorage is not available", e);
    }
    setLoading(false);
  }, []);

  const toggleTheme = () => {
    const newTheme = !isDarkMode;
    setIsDarkMode(newTheme);
    if (newTheme) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center transition-colors duration-500">
        <div className="w-8 h-8 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="relative min-h-screen overflow-hidden transition-colors duration-1000 bg-slate-50 dark:bg-black">
      <GENIUS_ATTENDANCE_CALCULATOR_INTERACTIVE_BG />
      
      {/* Theme Toggle */}
      <div className="absolute top-4 right-4 z-50">
        <GENIUS_ATTENDANCE_CALCULATOR_BUTTON
          onClick={toggleTheme}
          className="p-2 rounded-full bg-white/50 dark:bg-slate-800/50 backdrop-blur-md border border-slate-200 dark:border-white/10 text-black dark:text-slate-300 hover:bg-white dark:hover:bg-slate-700 transition-all w-10 h-10 flex items-center justify-center shadow-lg"
          variant="ghost"
          size="icon"
          title={isDarkMode ? "Switch to Day Mode" : "Switch to Night Mode"}
        >
          {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
        </GENIUS_ATTENDANCE_CALCULATOR_BUTTON>
      </div>
      
      <div className="relative z-10">
        <GENIUS_ATTENDANCE_CALCULATOR_CORE />
      </div>
    </div>
  );
}
