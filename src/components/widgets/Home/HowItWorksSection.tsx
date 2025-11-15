"use client";

import { FileText, Brain, Download, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const steps = [
  {
    step: "01",
    title: "Sign Up & Choose Template",
    description: "Create your account and select from our collection of professional resume templates.",
    icon: <FileText className="h-12 w-12" />,
  },
  {
    step: "02",
    title: "Tell AI About Yourself",
    description: "Simply describe your experience, skills, and goals. AI will understand and format it perfectly.",
    icon: <Brain className="h-12 w-12" />,
  },
  {
    step: "03",
    title: "Download & Apply",
    description: "Review, customize colors, and download your professional resume as PDF.",
    icon: <Download className="h-12 w-12" />,
  },
];

export function HowItWorksSection() {
  return (
    <section className="py-20 md:py-32 bg-slate-900/30">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="mb-4 text-4xl font-bold text-white md:text-5xl">
            How It Works
          </h2>
          <p className="text-xl text-slate-300">
            Create your resume in 3 simple steps
          </p>
        </div>

        <div className="mx-auto max-w-5xl">
          <div className="grid gap-12 md:grid-cols-3">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="relative text-center"
              >
                <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-linear-to-br from-cyan-500 to-blue-500 shadow-2xl shadow-cyan-500/50">
                  {step.icon}
                </div>
                
                <div className="mb-4 text-5xl font-bold text-cyan-500/20">{step.step}</div>
                
                <h3 className="mb-3 text-2xl font-bold text-white">{step.title}</h3>
                <p className="text-slate-300">{step.description}</p>

                {index < 2 && (
                  <div className="absolute top-10 left-full hidden w-full md:block">
                    <ArrowRight className="h-6 w-6 text-cyan-500/30" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

