"use client";

import { useAuth } from "@/components/context/AuthContext";
import { Navigation } from "./Navigation";
import { HeroSection } from "./HeroSection";
import { FeaturesSection } from "./FeaturesSection";
import { HowItWorksSection } from "./HowItWorksSection";
import { TemplateShowcase } from "./TemplateShowcase";
import { CTASection } from "./CTASection";
import { Footer } from "./Footer";

export function HomeClient() {
  const { user, signOut } = useAuth();

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-950 via-slate-900 to-slate-950">
      <Navigation 
        isAuthenticated={!!user} 
        userName={user?.name}
        onSignOut={signOut} 
      />
      
      <HeroSection isAuthenticated={!!user} />
      <FeaturesSection />
      <HowItWorksSection />
      <TemplateShowcase isAuthenticated={!!user} />
      <CTASection isAuthenticated={!!user} />
      <Footer />
    </div>
  );
}

