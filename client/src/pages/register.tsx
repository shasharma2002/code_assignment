import { useState } from "react";
import { Link, useLocation } from "wouter";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AuthLayout } from "@/components/auth-layout";
import { useAuth } from "@/hooks/use-auth";

const registerSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().email("Please enter a valid email address"),
  password: z.string()
    .min(8, "Password must be at least 8 characters")
    .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
    .regex(/[a-z]/, "Password must contain at least one lowercase letter")
    .regex(/[0-9]/, "Password must contain at least one number"),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

type RegisterForm = z.infer<typeof registerSchema>;

export default function Register() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [, setLocation] = useLocation();
  const { register: registerUser } = useAuth();

  const form = useForm<RegisterForm>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = async (data: RegisterForm) => {
    try {
      await registerUser({
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        password: data.password,
      });
      setLocation("/login");
    } catch (error) {
      // Error is handled by useAuth hook
    }
  };

  return (
    <AuthLayout>
      <div className="text-center mb-8">
        <div className="bg-emerald-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
          <span className="material-icons text-emerald-600 text-2xl">person_add</span>
        </div>
        <h2 className="text-2xl font-semibold text-slate-800">Create Account</h2>
        <p className="text-slate-600 mt-2">Join our secure platform</p>
      </div>

      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="firstName" className="block text-sm font-medium text-slate-700 mb-2">
              First Name
            </Label>
            <Input
              {...form.register("firstName")}
              type="text"
              id="firstName"
              placeholder="John"
            />
            {form.formState.errors.firstName && (
              <p className="text-red-600 text-sm mt-1">{form.formState.errors.firstName.message}</p>
            )}
          </div>
          <div>
            <Label htmlFor="lastName" className="block text-sm font-medium text-slate-700 mb-2">
              Last Name
            </Label>
            <Input
              {...form.register("lastName")}
              type="text"
              id="lastName"
              placeholder="Doe"
            />
            {form.formState.errors.lastName && (
              <p className="text-red-600 text-sm mt-1">{form.formState.errors.lastName.message}</p>
            )}
          </div>
        </div>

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
              placeholder="Create a strong password"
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
          <div className="mt-2 text-xs text-slate-500">
            Must be at least 8 characters with uppercase, lowercase, and numbers
          </div>
          {form.formState.errors.password && (
            <p className="text-red-600 text-sm mt-1">{form.formState.errors.password.message}</p>
          )}
        </div>

        <div>
          <Label htmlFor="confirmPassword" className="block text-sm font-medium text-slate-700 mb-2">
            Confirm Password
          </Label>
          <div className="relative">
            <Input
              {...form.register("confirmPassword")}
              type={showConfirmPassword ? "text" : "password"}
              id="confirmPassword"
              className="w-full pl-11 pr-11"
              placeholder="Confirm your password"
            />
            <span className="material-icons absolute left-3 top-3 text-slate-400 text-xl">lock</span>
            <button
              type="button"
              className="absolute right-3 top-3 text-slate-400 hover:text-slate-600"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            >
              <span className="material-icons text-xl">
                {showConfirmPassword ? "visibility" : "visibility_off"}
              </span>
            </button>
          </div>
          {form.formState.errors.confirmPassword && (
            <p className="text-red-600 text-sm mt-1">{form.formState.errors.confirmPassword.message}</p>
          )}
        </div>

        <Button
          type="submit"
          className="w-full bg-emerald-600 text-white py-3 hover:bg-emerald-700"
          disabled={form.formState.isSubmitting}
        >
          {form.formState.isSubmitting ? "Creating Account..." : "Create Account"}
        </Button>
      </form>

      <div className="mt-8 pt-6 border-t border-slate-200 text-center">
        <p className="text-slate-600">
          Already have an account?{" "}
          <Link href="/login" className="text-primary hover:text-primary/80 font-medium transition-colors">
            Sign in
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
}
