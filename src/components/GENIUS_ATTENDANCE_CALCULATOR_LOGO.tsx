import React, { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";

interface LogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
  showText?: boolean;
}

export const GENIUS_ATTENDANCE_CALCULATOR_LOGO = ({ className = "", size = "lg", showText = true }: LogoProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  // 3D Tilt Effect
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseX = useSpring(x, { stiffness: 500, damping: 100 });
  const mouseY = useSpring(y, { stiffness: 500, damping: 100 });

  const rotateX = useTransform(mouseY, [-0.5, 0.5], ["15deg", "-15deg"]);
  const rotateY = useTransform(mouseX, [-0.5, 0.5], ["-15deg", "15deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseXFromCenter = e.clientX - rect.left - width / 2;
    const mouseYFromCenter = e.clientY - rect.top - height / 2;
    x.set(mouseXFromCenter / width);
    y.set(mouseYFromCenter / height);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    setIsHovered(false);
  };

  const sizeClasses = {
    sm: "w-12 h-12",
    md: "w-20 h-20",
    lg: "w-32 h-32"
  };

  const textSizeClasses = {
    sm: "text-lg",
    md: "text-2xl",
    lg: "text-4xl"
  };

  return (
    <div className={`flex flex-col items-center justify-center ${className}`}>
      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className={`relative ${sizeClasses[size]} rounded-3xl cursor-pointer perspective-1000`}
      >
        {/* Interactive Glow Behind */}
        <motion.div
          animate={{
            scale: isHovered ? 1.2 : 1,
            opacity: isHovered ? 0.8 : 0.5,
          }}
          className="absolute inset-0 bg-cyan-500 blur-3xl rounded-full -z-10 transition-all duration-500 opacity-40"
        />

        {/* Logo Container */}
        <motion.div
          className="relative w-full h-full bg-black/80 backdrop-blur-md rounded-3xl overflow-hidden border border-cyan-500/30 shadow-[0_0_30px_rgba(6,182,212,0.15)] flex items-center justify-center group"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {/* Neon SVG Logo */}
          <div className="relative w-full h-full p-4 flex items-center justify-center">
            <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible">
              <defs>
                <filter id="neon-glow" x="-50%" y="-50%" width="200%" height="200%">
                  <feGaussianBlur stdDeviation="2" result="coloredBlur" />
                  <feMerge>
                    <feMergeNode in="coloredBlur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
                <linearGradient id="neon-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#06b6d4" /> {/* Cyan-500 */}
                  <stop offset="100%" stopColor="#3b82f6" /> {/* Blue-500 */}
                </linearGradient>
              </defs>
              
              {/* Stylized 'S' / Orbit Shape */}
              <motion.path
                d="M 70 20 C 90 20, 90 50, 50 50 C 10 50, 10 80, 30 80"
                fill="none"
                stroke="url(#neon-gradient)"
                strokeWidth="4"
                strokeLinecap="round"
                filter="url(#neon-glow)"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1.5, ease: "easeInOut" }}
              />
              
              {/* Stylized 'A' / Orbit Shape */}
              <motion.path
                d="M 30 20 L 50 80 L 70 20"
                fill="none"
                stroke="url(#neon-gradient)"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
                filter="url(#neon-glow)"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1.5, delay: 0.5, ease: "easeInOut" }}
              />
              
              {/* Crossing line for A */}
              <motion.path
                d="M 38 55 L 62 55"
                fill="none"
                stroke="url(#neon-gradient)"
                strokeWidth="4"
                strokeLinecap="round"
                filter="url(#neon-glow)"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.5, delay: 1.5, ease: "easeOut" }}
              />

              {/* Orbit Ring */}
              <motion.ellipse
                cx="50"
                cy="50"
                rx="40"
                ry="15"
                stroke="white"
                strokeWidth="1"
                fill="none"
                opacity="0.3"
                transform="rotate(-30 50 50)"
                initial={{ pathLength: 0, rotate: -30 }}
                animate={{ pathLength: 1, rotate: 330 }}
                transition={{ 
                  pathLength: { duration: 2, ease: "easeInOut" },
                  rotate: { duration: 10, repeat: Infinity, ease: "linear" }
                }}
              />
            </svg>
          </div>
          
          {/* Shine Effect */}
          <div className="absolute inset-0 bg-gradient-to-tr from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
        </motion.div>
      </motion.div>

      {showText && (
        <div className="mt-6 text-center relative z-10">
          <h1 className={`${textSizeClasses[size]} font-black text-black dark:text-transparent dark:bg-clip-text dark:bg-gradient-to-r dark:from-cyan-300 dark:via-white dark:to-cyan-300 tracking-tighter mb-1 transition-colors drop-shadow-[0_0_10px_rgba(6,182,212,0.5)]`}>
            Genius Attendance Tracker
          </h1>
          <p className="text-black dark:text-cyan-400 text-[10px] font-bold tracking-[0.3em] uppercase opacity-80 drop-shadow-[0_0_5px_rgba(6,182,212,0.5)]">
            Student Attendance Calculator
          </p>
        </div>
      )}
    </div>
  );
};
