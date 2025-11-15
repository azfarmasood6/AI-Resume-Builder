"use client";

import { Button } from "@/components/shadcn-ui/ui/button";
import Link from "next/link";
import { Sparkles, Star } from "lucide-react";
import { motion } from "framer-motion";

interface CTASectionProps {
  isAuthenticated: boolean;
}

export function CTASection({ isAuthenticated }: CTASectionProps) {
  return (
    <section className="relative overflow-hidden py-20 md:py-32">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-1/2 left-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/20 blur-3xl" />
      </div>

      <div className="container relative mx-auto px-4 md:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="mx-auto max-w-4xl text-center"
        >
          <h2 className="mb-6 text-4xl font-bold text-white md:text-6xl">
            Ready to Build Your
            <br />
            <span className="bg-linear-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
              Dream Resume?
            </span>
          </h2>

          <p className="mb-10 text-xl text-slate-300">
            Join thousands of professionals who landed their dream jobs
            <br className="hidden md:block" />
            with AI-powered resumes.
          </p>

          <div className="flex flex-col items-center justify-center space-y-4 sm:flex-row sm:space-x-4 sm:space-y-0">
            <Link href={isAuthenticated ? "/dashboard" : "/signup"}>
              <Button
                size="lg"
                className="group relative overflow-hidden bg-linear-to-r from-cyan-500 to-blue-500 px-8 py-6 text-lg font-semibold shadow-2xl shadow-cyan-500/50"
              >
                <span className="relative z-10 flex items-center">
                  Get Started Free
                  <Sparkles className="ml-2 h-5 w-5" />
                </span>
              </Button>
            </Link>
          </div>

          <div className="mt-12 flex items-center justify-center space-x-12">
            <div className="text-center">
              <div className="mb-2 text-4xl font-bold text-cyan-400">10K+</div>
              <div className="text-sm text-slate-400">Resumes Created</div>
            </div>
            <div className="h-12 w-px bg-white/10" />
            <div className="text-center">
              <div className="mb-2 flex items-center justify-center space-x-1 text-4xl font-bold text-cyan-400">
                <span>4.9</span>
                <Star className="h-6 w-6 fill-cyan-400" />
              </div>
              <div className="text-sm text-slate-400">User Rating</div>
            </div>
            <div className="h-12 w-px bg-white/10" />
            <div className="text-center">
              <div className="mb-2 text-4xl font-bold text-cyan-400">95%</div>
              <div className="text-sm text-slate-400">Success Rate</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

