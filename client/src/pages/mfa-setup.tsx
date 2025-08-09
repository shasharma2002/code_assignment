import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AuthLayout } from "@/components/auth-layout";
import { useAuth } from "@/hooks/use-auth";

const mfaSetupSchema = z.object({
  code: z.string().length(6, "Code must be 6 digits"),
});

type MfaSetupForm = z.infer<typeof mfaSetupSchema>;

export default function MfaSetup() {
  const [step, setStep] = useState<"qr" | "verify">("qr");
  const [qrData, setQrData] = useState<{
    secret: string;
    qrCode: string;
    manualEntryKey: string;
  } | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [, setLocation] = useLocation();
  const { setupMfa, verifyMfaSetup, user, isAuthenticated } = useAuth();

  const form = useForm<MfaSetupForm>({
    resolver: zodResolver(mfaSetupSchema),
    defaultValues: {
      code: "",
    },
  });

  // Redirect if not authenticated or MFA already enabled
  useEffect(() => {
    if (!isAuthenticated) {
      setLocation("/login");
      return;
    }
    if (user?.mfaEnabled) {
      setLocation("/dashboard");
      return;
    }
  }, [isAuthenticated, user, setLocation]);

  useEffect(() => {
    const initMfaSetup = async () => {
      if (step === "qr" && !qrData) {
        setIsLoading(true);
        try {
          const data = await setupMfa();
          setQrData(data);
        } catch (error) {
          // Error handled by useAuth
        } finally {
          setIsLoading(false);
        }
      }
    };

    initMfaSetup();
  }, [step, qrData, setupMfa]);

  const handleCopySecret = () => {
    if (qrData?.manualEntryKey) {
      navigator.clipboard.writeText(qrData.manualEntryKey);
    }
  };

  const onSubmit = async (data: MfaSetupForm) => {
    try {
      await verifyMfaSetup(data.code);
      setLocation("/dashboard");
    } catch (error) {
      // Error handled by useAuth
    }
  };

  if (!isAuthenticated || !user) {
    return null;
  }

  return (
    <AuthLayout>
      {step === "qr" && (
        <div className="text-center">
          <div className="bg-amber-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="material-icons text-amber-600 text-2xl">qr_code</span>
          </div>
          <h2 className="text-2xl font-semibold text-slate-800 mb-2">
            Set Up Two-Factor Authentication
          </h2>
          <p className="text-slate-600 mb-8">Scan this QR code with your authenticator app</p>

          {isLoading ? (
            <div className="flex justify-center items-center py-20">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
            </div>
          ) : qrData ? (
            <>
              {/* QR Code Display */}
              <div className="bg-white border-2 border-slate-200 rounded-lg p-6 mb-6 inline-block">
                <img
                  src={qrData.qrCode}
                  alt="QR Code for 2FA setup"
                  className="w-48 h-48 rounded-lg"
                />
              </div>

              {/* Manual Entry Option */}
              <div className="bg-slate-50 rounded-lg p-4 mb-6">
                <p className="text-sm text-slate-600 mb-2">Can't scan? Enter this code manually:</p>
                <div className="flex items-center justify-center space-x-2">
                  <code className="bg-white px-3 py-2 rounded border text-sm font-mono text-slate-800">
                    {qrData.manualEntryKey}
                  </code>
                  <button
                    onClick={handleCopySecret}
                    className="text-primary hover:text-primary/80 text-sm"
                  >
                    <span className="material-icons text-base">content_copy</span>
                  </button>
                </div>
              </div>

              {/* Instructions */}
              <div className="text-left bg-blue-50 rounded-lg p-4 mb-6">
                <h3 className="font-medium text-slate-800 mb-2 flex items-center">
                  <span className="material-icons text-blue-600 mr-2">info</span>
                  Instructions
                </h3>
                <ol className="text-sm text-slate-600 space-y-1 list-decimal list-inside">
                  <li>Download an authenticator app (Google Authenticator, Authy, etc.)</li>
                  <li>Scan the QR code above with your app</li>
                  <li>Enter the 6-digit code from your app below</li>
                </ol>
              </div>

              <Button
                onClick={() => setStep("verify")}
                className="w-full bg-primary text-white py-3 hover:bg-primary/90"
              >
                I've Scanned the QR Code
              </Button>
            </>
          ) : null}
        </div>
      )}

      {step === "verify" && (
        <div className="text-center">
          <div className="bg-emerald-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="material-icons text-emerald-600 text-2xl">verified_user</span>
          </div>
          <h2 className="text-2xl font-semibold text-slate-800 mb-2">Verify Your Setup</h2>
          <p className="text-slate-600 mb-8">Enter the 6-digit code from your authenticator app</p>

          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div>
              <Label htmlFor="code" className="block text-sm font-medium text-slate-700 mb-4">
                Verification Code
              </Label>
              <div className="flex justify-center">
                <Input
                  {...form.register("code")}
                  type="text"
                  id="code"
                  className="w-32 text-center text-2xl font-mono py-3 tracking-widest"
                  placeholder="000000"
                  maxLength={6}
                  onChange={(e) => {
                    const value = e.target.value.replace(/\D/g, '').slice(0, 6);
                    form.setValue("code", value);
                  }}
                />
              </div>
              <p className="text-xs text-slate-500 mt-2">Code refreshes every 30 seconds</p>
              {form.formState.errors.code && (
                <p className="text-red-600 text-sm mt-1">{form.formState.errors.code.message}</p>
              )}
            </div>

            <div className="space-y-3">
              <Button
                type="submit"
                className="w-full bg-emerald-600 text-white py-3 hover:bg-emerald-700"
                disabled={form.formState.isSubmitting || form.watch("code").length !== 6}
              >
                {form.formState.isSubmitting ? "Verifying..." : "Complete Setup"}
              </Button>
              <Button
                type="button"
                variant="ghost"
                onClick={() => setStep("qr")}
                className="w-full text-slate-600 hover:text-slate-800"
              >
                Back to QR Code
              </Button>
            </div>
          </form>
        </div>
      )}
    </AuthLayout>
  );
}
