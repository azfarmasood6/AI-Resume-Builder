"use client";

import { Button } from "@/components/shadcn-ui/ui/button";
import Link from "next/link";
import { Sparkles, ArrowRight, CheckCircle } from "lucide-react";
import { motion } from "framer-motion";

interface HeroSectionProps {
  isAuthenticated: boolean;
}

export function HeroSection({ isAuthenticated }: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden py-20 md:py-32">
      {/* Animated background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-1/4 left-1/4 h-96 w-96 rounded-full bg-cyan-500/20 blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 h-96 w-96 rounded-full bg-blue-500/20 blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 h-96 w-96 rounded-full bg-purple-500/10 blur-3xl animate-pulse delay-500" />
      </div>

      <div className="container relative mx-auto px-4 md:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-4xl text-center"
        >
          <div className="mb-6 inline-flex items-center space-x-2 rounded-full bg-cyan-500/10 px-4 py-2 text-sm text-cyan-400 border border-cyan-500/20">
            <Sparkles className="h-4 w-4" />
            <span>AI-Powered Resume Generation</span>
          </div>

          <h1 className="mb-6 text-5xl font-bold tracking-tight text-white md:text-7xl">
            Build Your{" "}
            <span className="bg-linear-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
              Perfect Resume
            </span>
            <br />
            in Minutes
          </h1>

          <p className="mb-10 text-xl text-slate-300 md:text-2xl">
            Let AI craft your professional resume with intelligent prompts.
            <br className="hidden md:block" />
            Choose from stunning templates and customize with ease.
          </p>

          <div className="flex flex-col items-center justify-center space-y-4 sm:flex-row sm:space-x-4 sm:space-y-0">
            <Link href={isAuthenticated ? "/dashboard" : "/signup"}>
              <Button
                size="lg"
                className="group relative overflow-hidden bg-linear-to-r from-cyan-500 to-blue-500 px-8 py-6 text-lg font-semibold shadow-2xl shadow-cyan-500/50 transition-all hover:shadow-cyan-500/70"
              >
                <span className="relative z-10 flex items-center">
                  Create Your Resume
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </span>
                <div className="absolute inset-0 bg-linear-to-r from-blue-500 to-purple-500 opacity-0 transition-opacity group-hover:opacity-100" />
              </Button>
            </Link>
            
            <Button
              size="lg"
              variant="outline"
              className="border-cyan-500/30 px-8 py-6 text-lg text-cyan-400 hover:bg-cyan-500/10"
            >
              View Examples
            </Button>
          </div>

          <div className="mt-12 flex items-center justify-center space-x-8 text-sm text-slate-400">
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-5 w-5 text-cyan-400" />
              <span>No credit card required</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-5 w-5 text-cyan-400" />
              <span>Free templates</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

