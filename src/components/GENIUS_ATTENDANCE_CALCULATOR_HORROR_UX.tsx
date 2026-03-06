import React, { useEffect, useState, useRef } from 'react';
import { motion, useAnimation } from 'motion/react';

// --- Ghost Cursor ---
// Removed as per user request


// --- Glitch Text ---
export const GlitchText = ({ text, className = "" }: { text: string, className?: string }) => {
  return (
    <div className={`relative inline-block group ${className}`}>
      <span className="relative z-10">{text}</span>
      <span className="absolute top-0 left-0 -z-10 w-full h-full text-red-500 opacity-0 group-hover:opacity-70 animate-pulse translate-x-[2px] translate-y-[2px]">
        {text}
      </span>
      <span className="absolute top-0 left-0 -z-10 w-full h-full text-blue-500 opacity-0 group-hover:opacity-70 animate-pulse translate-x-[-2px] translate-y-[-2px] delay-75">
        {text}
      </span>
    </div>
  );
};

// --- WatcherEyes Removed ---

// --- Skeleton Loader (Horror Theme) ---
export const HorrorSkeleton = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => {
  return (
    <div className={`relative overflow-hidden bg-slate-800/50 rounded-lg ${className}`} {...props}>
      <div className="absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite] bg-gradient-to-r from-transparent via-red-900/20 to-transparent" />
    </div>
  );
};
