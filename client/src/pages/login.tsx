import { useState } from "react";
import { Link, useLocation } from "wouter";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { AuthLayout } from "@/components/auth-layout";
import { MfaVerification } from "@/components/mfa-verification";
import { useAuth } from "@/hooks/use-auth";

const loginSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
  password: z.string().min(1, "Password is required"),
});

type LoginForm = z.infer<typeof loginSchema>;

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [showMfaVerification, setShowMfaVerification] = useState(false);
  const [, setLocation] = useLocation();
  const { login, isAuthenticated, user } = useAuth();

  const form = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  // Redirect if already authenticated and MFA is enabled
  if (isAuthenticated && user?.mfaEnabled) {
    setLocation("/dashboard");
    return null;
  }
  
  // Redirect to MFA setup if authenticated but MFA not enabled
  if (isAuthenticated && user && !user.mfaEnabled) {
    setLocation("/mfa-setup");
    return null;
  }

  const onSubmit = async (data: LoginForm) => {
    try {
      const result = await login(data.email, data.password);
      
      if (result.requiresMfa) {
        setShowMfaVerification(true);
      } else {
        // Check if user needs to set up MFA
        setLocation("/mfa-setup");
      }
    } catch (error) {
      // Error is handled by useAuth hook
    }
  };

  const handleMfaSuccess = () => {
    setLocation("/dashboard");
  };

  if (showMfaVerification) {
    return (
      <AuthLayout>
        <MfaVerification onSuccess={handleMfaSuccess} />
      </AuthLayout>
    );
  }

  return (
    <AuthLayout>
      <div className="text-center mb-8">
        <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
          <span className="material-icons text-primary text-2xl">lock</span>
        </div>
        <h2 className="text-2xl font-semibold text-slate-800">Welcome Back</h2>
        <p className="text-slate-600 mt-2">Sign in to your secure account</p>
      </div>

      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <div>
          <Label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-2">
            Email Address
          </Label>
          <div className="relative">
            <Input
              {...form.register("email")}
              type="email"
              id="email"
              className="w-full pl-11"
              placeholder="you@example.com"
            />
            <span className="material-icons absolute left-3 top-3 text-slate-400 text-xl">email</span>
          </div>
          {form.formState.errors.email && (
            <p className="text-red-600 text-sm mt-1">{form.formState.errors.email.message}</p>
          )}
        </div>

        <div>
          <Label htmlFor="password" className="block text-sm font-medium text-slate-700 mb-2">
            Password
          </Label>
          <div className="relative">
            <Input
              {...form.register("password")}
              type={showPassword ? "text" : "password"}
              id="password"
              className="w-full pl-11 pr-11"
              placeholder="Enter your password"
            />
            <span className="material-icons absolute left-3 top-3 text-slate-400 text-xl">lock</span>
            <button
              type="button"
              className="absolute right-3 top-3 text-slate-400 hover:text-slate-600"
              onClick={() => setShowPassword(!showPassword)}
            >
              <span className="material-icons text-xl">
                {showPassword ? "visibility" : "visibility_off"}
              </span>
            </button>
          </div>
          {form.formState.errors.password && (
            <p className="text-red-600 text-sm mt-1">{form.formState.errors.password.message}</p>
          )}
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Checkbox id="remember" />
            <Label htmlFor="remember" className="text-sm text-slate-600">
              Remember me
            </Label>
          </div>
          <Link href="#" className="text-sm text-primary hover:text-primary/80 transition-colors">
            Forgot password?
          </Link>
        </div>

        <Button
          type="submit"
          className="w-full bg-primary text-white py-3 hover:bg-primary/90"
          disabled={form.formState.isSubmitting}
        >
          <span className="flex items-center justify-center space-x-2">
            <span>{form.formState.isSubmitting ? "Signing In..." : "Sign In"}</span>
            <span className="material-icons text-sm">arrow_forward</span>
          </span>
        </Button>
      </form>

      <div className="mt-8 pt-6 border-t border-slate-200 text-center">
        <p className="text-slate-600">
          Don't have an account?{" "}
          <Link href="/register" className="text-primary hover:text-primary/80 font-medium transition-colors">
            Sign up
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
}
