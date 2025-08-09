import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/hooks/use-auth";
import { useLocation } from "wouter";

interface MfaVerificationProps {
  onSuccess: () => void;
}

export function MfaVerification({ onSuccess }: MfaVerificationProps) {
  const [code, setCode] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [countdown, setCountdown] = useState(30);
  const { verifyMfa } = useAuth();
  const [, setLocation] = useLocation();

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown(prev => {
        if (prev <= 1) {
          return 30; // Reset countdown
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (code.length !== 6) return;

    setIsLoading(true);
    try {
      await verifyMfa(code);
      onSuccess();
    } catch (error) {
      // Error is handled by useAuth hook
    } finally {
      setIsLoading(false);
    }
  };

  const handleBackToLogin = () => {
    setLocation("/login");
  };

  return (
    <div className="text-center">
      <div className="bg-blue-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
        <span className="material-icons text-blue-600 text-2xl">security</span>
      </div>
      <h2 className="text-2xl font-semibold text-slate-800 mb-2">Two-Factor Authentication</h2>
      <p className="text-slate-600 mb-8">Enter the code from your authenticator app</p>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <Label htmlFor="mfaCode" className="block text-sm font-medium text-slate-700 mb-4">
            Authentication Code
          </Label>
          <div className="flex justify-center">
            <Input
              type="text"
              id="mfaCode"
              value={code}
              onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
              className="w-40 text-center text-3xl font-mono py-4 tracking-widest"
              placeholder="000000"
              maxLength={6}
              required
            />
          </div>
          <div className="flex items-center justify-center mt-4 space-x-2">
            <span className="material-icons text-slate-400 text-sm">schedule</span>
            <p className="text-xs text-slate-500">
              Code expires in <span className="font-mono">{countdown}s</span>
            </p>
          </div>
        </div>

        <div className="space-y-3">
          <Button
            type="submit"
            className="w-full bg-primary text-white py-3 hover:bg-primary/90"
            disabled={isLoading || code.length !== 6}
          >
            {isLoading ? "Verifying..." : "Verify & Continue"}
          </Button>
          
          <div className="flex items-center justify-center space-x-4 text-sm">
            <button 
              type="button" 
              className="text-slate-600 hover:text-slate-800 transition-colors"
              onClick={() => setCountdown(30)}
            >
              Resend Code
            </button>
            <span className="text-slate-300">|</span>
            <button 
              type="button" 
              onClick={handleBackToLogin}
              className="text-slate-600 hover:text-slate-800 transition-colors"
            >
              Back to Login
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
