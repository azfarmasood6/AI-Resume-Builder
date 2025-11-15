"use client";

import { useAuth } from "@/components/context/AuthContext";
import { AuthCard } from "./AuthCard";
import { SignInForm } from "./SignInForm";

export function SignInClient() {
  const { signIn } = useAuth();

  return (
    <AuthCard
      title="Welcome back"
      description="Sign in to your account to continue"
    >
      <SignInForm onSubmit={signIn} />
    </AuthCard>
  );
}

