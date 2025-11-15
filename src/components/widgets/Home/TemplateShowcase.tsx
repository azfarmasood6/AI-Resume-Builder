"use client";

import { Button } from "@/components/shadcn-ui/ui/button";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const templates = ["Modern", "Classic", "Creative", "Minimal", "Bold", "Elegant"];

interface TemplateShowcaseProps {
  isAuthenticated: boolean;
}

export function TemplateShowcase({ isAuthenticated }: TemplateShowcaseProps) {
  return (
    <section className="py-20 md:py-32">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="mb-4 text-4xl font-bold text-white md:text-5xl">
            Professional Templates
          </h2>
          <p className="text-xl text-slate-300">
            Beautifully designed templates that stand out
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {templates.map((template, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative aspect-3/4 overflow-hidden rounded-2xl border border-white/10 bg-slate-900/50 p-8 backdrop-blur-sm transition-all hover:border-cyan-500/50 hover:shadow-2xl hover:shadow-cyan-500/20"
            >
              <div className="flex h-full flex-col">
                <div className="mb-4 h-12 w-12 rounded-lg bg-linear-to-br from-cyan-500 to-blue-500" />
                <div className="mb-2 h-3 w-3/4 rounded bg-slate-700" />
                <div className="mb-4 h-2 w-1/2 rounded bg-slate-800" />
                <div className="space-y-2">
                  <div className="h-2 rounded bg-slate-800" />
                  <div className="h-2 rounded bg-slate-800" />
                  <div className="h-2 w-4/5 rounded bg-slate-800" />
                </div>
              </div>
              
              <div className="absolute bottom-4 left-4 right-4">
                <p className="text-lg font-semibold text-white">{template}</p>
              </div>

              <div className="absolute inset-0 bg-linear-to-t from-cyan-500/10 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
            </motion.div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link href={isAuthenticated ? "/dashboard" : "/signup"}>
            <Button
              size="lg"
              variant="outline"
              className="border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/10"
            >
              Browse All Templates
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}

