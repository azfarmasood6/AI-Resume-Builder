"use client";

import { Brain, Layout, Palette, Edit3, Download, Zap } from "lucide-react";
import { motion } from "framer-motion";

const features = [
  {
    icon: <Brain className="h-8 w-8" />,
    title: "AI-Powered Generation",
    description: "Let AI write your resume content based on simple prompts and your information.",
    gradient: "from-cyan-500 to-blue-500",
  },
  {
    icon: <Layout className="h-8 w-8" />,
    title: "Professional Templates",
    description: "Choose from a variety of ATS-friendly templates designed by professionals.",
    gradient: "from-blue-500 to-purple-500",
  },
  {
    icon: <Palette className="h-8 w-8" />,
    title: "Custom Themes",
    description: "Personalize your resume with custom colors and styling options.",
    gradient: "from-purple-500 to-pink-500",
  },
  {
    icon: <Edit3 className="h-8 w-8" />,
    title: "Easy Editing",
    description: "Update your resume anytime with simple prompts. No complex forms.",
    gradient: "from-pink-500 to-red-500",
  },
  {
    icon: <Download className="h-8 w-8" />,
    title: "PDF Export",
    description: "Download your resume as a high-quality PDF ready for applications.",
    gradient: "from-red-500 to-orange-500",
  },
  {
    icon: <Zap className="h-8 w-8" />,
    title: "Lightning Fast",
    description: "Generate complete resumes in seconds, not hours.",
    gradient: "from-orange-500 to-yellow-500",
  },
];

export function FeaturesSection() {
  return (
    <section className="py-20 md:py-32">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="mb-4 text-4xl font-bold text-white md:text-5xl">
            Powerful Features
          </h2>
          <p className="text-xl text-slate-300">
            Everything you need to create a stunning resume
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-slate-900/50 p-8 backdrop-blur-sm transition-all hover:border-white/20 hover:bg-slate-900/70"
            >
              <div className={`mb-4 inline-flex rounded-xl bg-linear-to-r ${feature.gradient} p-3`}>
                {feature.icon}
              </div>
              <h3 className="mb-2 text-xl font-bold text-white">{feature.title}</h3>
              <p className="text-slate-300">{feature.description}</p>
              
              <div className={`absolute inset-0 bg-linear-to-r ${feature.gradient} opacity-0 transition-opacity group-hover:opacity-5`} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

