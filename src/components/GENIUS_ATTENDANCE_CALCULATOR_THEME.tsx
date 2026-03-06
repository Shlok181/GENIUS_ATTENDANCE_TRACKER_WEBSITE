import { motion, AnimatePresence } from "motion/react";
import { Palette, X, Shuffle, Sparkles } from "lucide-react";
import React, { useState } from "react";
import { GENIUS_ATTENDANCE_CALCULATOR_BUTTON as LiquidButton } from "./ui/GENIUS_ATTENDANCE_CALCULATOR_BUTTON";

interface ThemeSettingsProps {
  colors: string[];
  setColors: (colors: string[]) => void;
}

// Helper to convert HSL to Hex
function hslToHex(h: number, s: number, l: number) {
  l /= 100;
  const a = s * Math.min(l, 1 - l) / 100;
  const f = (n: number) => {
    const k = (n + h / 30) % 12;
    const color = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
    return Math.round(255 * color).toString(16).padStart(2, '0');
  };
  return `#${f(0)}${f(8)}${f(4)}`;
}

export const GENIUS_ATTENDANCE_CALCULATOR_THEME = ({ colors, setColors }: ThemeSettingsProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleSpectrumClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const width = rect.width;
    const hue = (x / width) * 360;

    // Generate 3 harmonious colors based on the selected hue
    // We use high saturation (80-90%) and medium lightness (50-60%) for vibrant aura
    const c1 = hslToHex(hue, 90, 60); // Main
    const c2 = hslToHex((hue + 60) % 360, 85, 55); // Analogous/Triadic
    const c3 = hslToHex((hue - 60 + 360) % 360, 85, 55); // Analogous/Triadic

    setColors([c3, c1, c2]);
  };

  const randomizeColors = () => {
    const randomHue = Math.random() * 360;
    const c1 = hslToHex(randomHue, 90, 60);
    const c2 = hslToHex((randomHue + 90) % 360, 85, 55);
    const c3 = hslToHex((randomHue + 180) % 360, 85, 55);
    setColors([c1, c2, c3]);
  };

  return (
    <div className="fixed top-4 left-4 z-50">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: -20, x: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0, x: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: -20, x: -20 }}
            className="absolute top-16 left-0 bg-white/90 dark:bg-slate-900/80 backdrop-blur-2xl border border-slate-200 dark:border-white/10 p-6 rounded-[2rem] shadow-2xl w-80 overflow-hidden"
          >
            {/* Glass Reflection */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent pointer-events-none" />

            <div className="space-y-6 relative z-10">
              {/* Header */}
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-black text-black dark:text-white uppercase tracking-widest flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-indigo-500" />
                  Aura Theme
                </h3>
                <LiquidButton
                  onClick={randomizeColors}
                  className="w-8 h-8 group"
                  title="Randomize"
                  variant="secondary"
                  size="icon"
                >
                  <Shuffle className="w-4 h-4 group-hover:rotate-180 transition-transform duration-500" />
                </LiquidButton>
              </div>

              {/* Spectrum Bar */}
              <div>
                <label className="text-[10px] text-black dark:text-slate-400 font-bold uppercase tracking-widest mb-2 block">
                  Global Hue
                </label>
                <div 
                  className="w-full h-6 rounded-full cursor-pointer shadow-inner relative overflow-hidden group"
                  style={{
                    background: "linear-gradient(to right, #ff0000, #ffff00, #00ff00, #00ffff, #0000ff, #ff00ff, #ff0000)"
                  }}
                  onClick={handleSpectrumClick}
                >
                   <div className="absolute inset-0 bg-white/0 group-hover:bg-white/10 transition-colors" />
                </div>
                <p className="text-[9px] text-black dark:text-slate-500 mt-1 text-right font-medium">Click to set vibe</p>
              </div>

              {/* Custom Color Pickers */}
              <div>
                <label className="text-[10px] text-black dark:text-slate-400 font-bold uppercase tracking-widest mb-2 block">
                  Custom Colors
                </label>
                <div className="flex gap-2 justify-between">
                  {colors.map((color, index) => (
                    <div key={index} className="flex flex-col items-center gap-1 flex-1">
                      <div className="relative w-full aspect-square rounded-xl overflow-hidden shadow-sm border border-slate-200 dark:border-white/10 group">
                        <input
                          type="color"
                          value={color}
                          onChange={(e) => {
                            const newColors = [...colors];
                            newColors[index] = e.target.value;
                            setColors(newColors);
                          }}
                          className="absolute inset-0 w-[150%] h-[150%] -top-[25%] -left-[25%] p-0 m-0 cursor-pointer border-0 opacity-0"
                        />
                        <div 
                          className="w-full h-full transition-transform group-hover:scale-110"
                          style={{ backgroundColor: color }}
                        />
                      </div>
                      <span className="text-[9px] font-mono text-slate-400 uppercase">{color}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <LiquidButton
        onClick={() => setIsOpen(!isOpen)}
        className="relative z-50 shadow-2xl"
        variant={isOpen ? "default" : "secondary"}
        size="icon"
      >
        <AnimatePresence mode="wait" initial={false}>
          {isOpen ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <X className="w-6 h-6" />
            </motion.div>
          ) : (
            <motion.div
              key="palette"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <Palette className="w-6 h-6" />
            </motion.div>
          )}
        </AnimatePresence>
        
        {!isOpen && (
          <span className="absolute top-0 right-0 -mt-1 -mr-1 flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-indigo-500"></span>
          </span>
        )}
      </LiquidButton>
    </div>
  );
};
