import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { authApi, AuthUser, setAuthToken, getAuthToken, removeAuthToken, isAuthenticated } from "@/lib/auth";
import { useToast } from "@/hooks/use-toast";

interface AuthContextType {
  user: AuthUser | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<{ requiresMfa: boolean }>;
  register: (userData: { email: string; password: string; firstName: string; lastName: string }) => Promise<void>;
  logout: () => void;
  setupMfa: () => Promise<{ secret: string; qrCode: string; manualEntryKey: string }>;
  verifyMfaSetup: (token: string) => Promise<void>;
  verifyMfa: (token: string) => Promise<void>;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  const isUserAuthenticated = isAuthenticated();

  useEffect(() => {
    const initializeAuth = async () => {
      if (isUserAuthenticated) {
        try {
          const profile = await authApi.getProfile();
          setUser({
            id: profile.id,
            email: profile.email,
            firstName: profile.firstName,
            lastName: profile.lastName,
            mfaEnabled: profile.mfaEnabled,
          });
        } catch (error) {
          // Silently remove invalid token instead of causing unhandled rejection
          console.warn("Failed to fetch user profile, removing token:", error);
          removeAuthToken();
        }
      }
      setIsLoading(false);
    };

    initializeAuth();
  }, [isUserAuthenticated]);

  // Update API request headers with token
  useEffect(() => {
    const token = getAuthToken();
    if (token) {
      // This will be handled by the queryClient's credentials: "include"
      // But we can also set Authorization header if needed
    }
  }, []);

  const login = async (email: string, password: string) => {
    try {
      const response = await authApi.login(email, password);
      setAuthToken(response.token);
      setUser(response.user);
      
      if (!response.requiresMfa) {
        toast({
          title: "Success",
          description: "Logged in successfully!",
        });
      }
      
      return { requiresMfa: response.requiresMfa };
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Login failed",
        variant: "destructive",
      });
      throw error;
    }
  };

  const register = async (userData: { email: string; password: string; firstName: string; lastName: string }) => {
    try {
      await authApi.register(userData);
      toast({
        title: "Success",
        description: "Account created successfully! Please log in.",
      });
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Registration failed",
        variant: "destructive",
      });
      throw error;
    }
  };

  const logout = () => {
    removeAuthToken();
    setUser(null);
    toast({
      title: "Success",
      description: "Logged out successfully",
    });
  };

  const setupMfa = async () => {
    try {
      return await authApi.getMfaSetup();
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to setup MFA",
        variant: "destructive",
      });
      throw error;
    }
  };

  const verifyMfaSetup = async (token: string) => {
    try {
      await authApi.verifyMfaSetup(token);
      // Update user state to reflect MFA is now enabled
      if (user) {
        setUser({ ...user, mfaEnabled: true });
      }
      toast({
        title: "Success",
        description: "Two-factor authentication has been successfully enabled!",
      });
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "MFA verification failed",
        variant: "destructive",
      });
      throw error;
    }
  };

  const verifyMfa = async (token: string) => {
    try {
      await authApi.verifyMfa(token);
      toast({
        title: "Success",
        description: "Authentication successful!",
      });
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "MFA verification failed",
        variant: "destructive",
      });
      throw error;
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        login,
        register,
        logout,
        setupMfa,
        verifyMfaSetup,
        verifyMfa,
        isAuthenticated: isUserAuthenticated && !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
