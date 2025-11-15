"use client";

import { Logo } from "@/components/layout/Logo";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-slate-950/50 py-12">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between space-y-4 md:flex-row md:space-y-0">
          <Logo />
          
          <p className="text-sm text-slate-400">
            © 2025 AI Resume Builder. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

