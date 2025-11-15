"use client";

import Link from "next/link";
import { Brain, Sparkles } from "lucide-react";

export function Logo() {
  return (
    <Link href="/" className="flex items-center space-x-3 group relative z-10">
      <div className="relative">
        {/* Multi-layer animated glow */}
        <div className="absolute inset-0 bg-linear-to-r from-cyan-500 via-blue-500 to-purple-500 blur-3xl rounded-full scale-150 opacity-30 group-hover:opacity-60 group-hover:scale-[180%] transition-all duration-1000" />
        <div className="absolute inset-0 bg-cyan-500/20 dark:bg-cyan-500/40 blur-2xl rounded-full animate-pulse" />

        {/* Icon container with modern styling */}
        <div className="relative bg-linear-to-br from-cyan-500/20 via-blue-500/15 to-purple-500/20 dark:from-cyan-500/30 dark:via-blue-500/25 dark:to-purple-500/30 p-3.5 rounded-2xl border-2 border-cyan-500/40 dark:border-cyan-400/60 group-hover:border-blue-500/70 dark:group-hover:border-blue-400/80 transition-all duration-700 group-hover:scale-105 group-hover:rotate-6 shadow-2xl shadow-cyan-500/30 dark:shadow-cyan-400/50">
          <Brain className="h-7 w-7 text-cyan-600 dark:text-cyan-400 relative z-10 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-all duration-500" />

          {/* Floating animated sparkles */}
          <Sparkles className="h-4 w-4 text-blue-500 dark:text-blue-400 absolute -top-1.5 -right-1.5 animate-bounce z-20" />
        </div>
      </div>

      {/* Brand text with subtle styling */}
      <div className="flex flex-col relative">
        <span className="font-bold text-xl md:text-2xl bg-linear-to-r from-cyan-600 via-blue-600 to-purple-600 dark:from-cyan-400 dark:via-blue-400 dark:to-purple-400 bg-clip-text text-transparent group-hover:from-blue-600 group-hover:via-purple-600 group-hover:to-pink-600 dark:group-hover:from-blue-400 dark:group-hover:via-purple-400 dark:group-hover:to-pink-400 transition-all duration-700">
          AI Resume Builder
        </span>
        <span className="text-[10px] md:text-xs text-cyan-600/70 dark:text-cyan-400/70 font-medium tracking-[0.15em] uppercase group-hover:tracking-[0.2em] transition-all duration-500">
          ✨ Powered by Intelligence
        </span>
      </div>
    </Link>
  );
}

