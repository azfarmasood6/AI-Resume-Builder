"use client";

import { Button } from "@/components/shadcn-ui/ui/button";
import { Logo } from "@/components/layout/Logo";
import { ToggleDarkThemeButton } from "@/components/shadcn-ui/components/ToggleDarkThemeButton";
import Link from "next/link";

interface NavigationProps {
  isAuthenticated: boolean;
  userName?: string;
  onSignOut: () => void;
}

export function Navigation({ isAuthenticated, onSignOut }: NavigationProps) {
  return (
    <nav className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/80 backdrop-blur-xl">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          <Logo />
          
          <div className="flex items-center space-x-4">
            <ToggleDarkThemeButton />
            
            {isAuthenticated ? (
              <>
                <Link href="/dashboard">
                  <Button variant="ghost" className="text-cyan-400 hover:text-cyan-300">
                    Dashboard
                  </Button>
                </Link>
                <Button
                  onClick={onSignOut}
                  variant="outline"
                  className="border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/10"
                >
                  Sign Out
                </Button>
              </>
            ) : (
              <>
                <Link href="/signin">
                  <Button variant="ghost" className="text-cyan-400 hover:text-cyan-300">
                    Sign In
                  </Button>
                </Link>
                <Link href="/signup">
                  <Button className="bg-linear-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600">
                    Get Started
                  </Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}

