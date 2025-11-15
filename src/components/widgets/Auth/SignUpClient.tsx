"use client";

import { useAuth } from "@/components/context/AuthContext";
import { AuthCard } from "./AuthCard";
import { SignUpForm } from "./SignUpForm";

export function SignUpClient() {
  const { signUp } = useAuth();

  return (
    <AuthCard
      title="Create an account"
      description="Enter your information to get started"
    >
      <SignUpForm onSubmit={signUp} />
    </AuthCard>
  );
}

