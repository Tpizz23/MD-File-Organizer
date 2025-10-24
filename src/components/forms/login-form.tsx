"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useSupabaseClient } from "@supabase/auth-helpers-react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Input } from "@/components/ui/input";
import { PrimaryButton } from "@/components/ui/primary-button";
import { toast } from "sonner";

const authSchema = z.object({
  email: z.string().email("Enter a valid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  fullName: z.string().min(2, "Full name must be at least 2 characters").optional()
});

type AuthFormValues = z.infer<typeof authSchema>;

export function LoginForm() {
  const supabase = useSupabaseClient();
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<AuthFormValues>({
    resolver: zodResolver(authSchema),
    defaultValues: {
      email: "",
      password: "",
      fullName: ""
    }
  });

  const onSubmit = async (values: AuthFormValues) => {
    setIsSubmitting(true);
    
    if (isSignUp) {
      // Handle sign up
      const { error } = await supabase.auth.signUp({
        email: values.email,
        password: values.password,
        options: {
          data: {
            full_name: values.fullName
          }
        }
      });

      if (error) {
        toast.error(error.message);
        setIsSubmitting(false);
        return;
      }

      toast.success("Account created! Please check your email to verify your account.");
    } else {
      // Handle sign in
      const { error } = await supabase.auth.signInWithPassword({
        email: values.email,
        password: values.password
      });

      if (error) {
        toast.error(error.message);
        setIsSubmitting(false);
        return;
      }

      toast.success("Welcome back! Redirecting to your dashboard.");
      router.push("/dashboard");
    }
    
    setIsSubmitting(false);
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-6 rounded-3xl bg-white p-8 shadow-lg"
    >
      <div>
        <h1 className="text-2xl font-semibold text-slate-900">
          {isSignUp ? "Create account" : "Sign in"}
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          {isSignUp 
            ? "Join DocuPulse and start organizing your documents with AI assistance."
            : "Access your DocuPulse workspace and pick up where you left off."
          }
        </p>
      </div>

      {isSignUp && (
        <label className="block">
          <span className="text-sm font-medium text-slate-700">Full Name</span>
          <Input
            type="text"
            placeholder="John Doe"
            autoComplete="name"
            {...register("fullName")}
          />
          {errors.fullName ? (
            <p className="mt-1 text-xs text-red-500">{errors.fullName.message}</p>
          ) : null}
        </label>
      )}

      <label className="block">
        <span className="text-sm font-medium text-slate-700">Email</span>
        <Input
          type="email"
          placeholder="you@example.com"
          autoComplete="email"
          {...register("email")}
        />
        {errors.email ? (
          <p className="mt-1 text-xs text-red-500">{errors.email.message}</p>
        ) : null}
      </label>

      <label className="block">
        <span className="text-sm font-medium text-slate-700">Password</span>
        <Input
          type="password"
          placeholder="••••••••"
          autoComplete="current-password"
          {...register("password")}
        />
        {errors.password ? (
          <p className="mt-1 text-xs text-red-500">
            {errors.password.message}
          </p>
        ) : null}
      </label>

      <PrimaryButton
        type="submit"
        className="w-full"
        disabled={isSubmitting}
      >
        {isSubmitting 
          ? (isSignUp ? "Creating account…" : "Signing in…") 
          : (isSignUp ? "Create account" : "Sign in")
        }
      </PrimaryButton>

      <div className="text-center">
        <button
          type="button"
          onClick={() => setIsSignUp(!isSignUp)}
          className="text-sm text-blue-600 hover:text-blue-500"
        >
          {isSignUp 
            ? "Already have an account? Sign in" 
            : "Need an account? Sign up"
          }
        </button>
      </div>
    </form>
  );
}
