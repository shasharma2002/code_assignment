import { useEffect } from "react";
import { useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useAuth } from "@/hooks/use-auth";
import { authApi } from "@/lib/auth";

export default function Dashboard() {
  const { user, isAuthenticated, logout } = useAuth();
  const [, setLocation] = useLocation();

  // Redirect if not authenticated
  useEffect(() => {
    if (!isAuthenticated) {
      setLocation("/login");
    }
  }, [isAuthenticated, setLocation]);

  const { data: profile, isLoading } = useQuery({
    queryKey: ["/api/user/profile"],
    queryFn: () => authApi.getProfile(),
    enabled: isAuthenticated,
  });

  const handleLogout = () => {
    logout();
    setLocation("/login");
  };

  if (!isAuthenticated || !user) {
    return null;
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="bg-primary p-2 rounded-lg">
                <span className="material-icons text-white text-xl">security</span>
              </div>
              <h1 className="text-xl font-semibold text-slate-800">SecureAuth</h1>
            </div>
            
            <nav className="hidden md:flex space-x-8">
              <a href="#" className="text-slate-600 hover:text-slate-800 transition-colors">Features</a>
              <a href="#" className="text-slate-600 hover:text-slate-800 transition-colors">Security</a>
              <a href="#" className="text-slate-600 hover:text-slate-800 transition-colors">Support</a>
            </nav>
            
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-3">
                <span className="text-sm text-slate-600">{user.email}</span>
                <Button
                  variant="ghost"
                  onClick={handleLogout}
                  className="flex items-center space-x-2 text-slate-600 hover:text-slate-800"
                >
                  <span className="material-icons text-lg">logout</span>
                  <span className="hidden sm:block">Logout</span>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-800 mb-2">Dashboard</h1>
          <p className="text-slate-600">Welcome to your secure account, {user.firstName}!</p>
        </div>

        {/* Security Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-slate-800">Account Security</h3>
                <span className="material-icons text-emerald-600">verified_user</span>
              </div>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-600">Two-Factor Auth</span>
                  <span className="flex items-center text-emerald-600 text-sm">
                    <span className="material-icons text-base mr-1">check_circle</span>
                    {user.mfaEnabled ? "Enabled" : "Disabled"}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-600">Password Strength</span>
                  <span className="text-emerald-600 text-sm font-medium">Strong</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-600">Last Login</span>
                  <span className="text-slate-500 text-sm">
                    {profile?.lastLogin 
                      ? new Date(profile.lastLogin).toLocaleDateString()
                      : "Never"
                    }
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-slate-800">Recent Activity</h3>
                <span className="material-icons text-blue-600">history</span>
              </div>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                  <div className="flex-1">
                    <p className="text-sm text-slate-800">Successful login</p>
                    <p className="text-xs text-slate-500">Just now</p>
                  </div>
                </div>
                {user.mfaEnabled && (
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <div className="flex-1">
                      <p className="text-sm text-slate-800">2FA setup completed</p>
                      <p className="text-xs text-slate-500">Recently</p>
                    </div>
                  </div>
                )}
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                  <div className="flex-1">
                    <p className="text-sm text-slate-800">Account created</p>
                    <p className="text-xs text-slate-500">
                      {profile?.createdAt 
                        ? new Date(profile.createdAt).toLocaleDateString()
                        : "Unknown"
                      }
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-slate-800">Quick Actions</h3>
                <span className="material-icons text-slate-600">settings</span>
              </div>
              <div className="space-y-3">
                <button className="w-full text-left p-3 rounded-lg bg-slate-50 hover:bg-slate-100 transition-colors">
                  <div className="flex items-center space-x-3">
                    <span className="material-icons text-slate-600">key</span>
                    <span className="text-sm text-slate-800">Change Password</span>
                  </div>
                </button>
                <button 
                  className="w-full text-left p-3 rounded-lg bg-slate-50 hover:bg-slate-100 transition-colors"
                  onClick={() => !user.mfaEnabled && setLocation("/mfa-setup")}
                >
                  <div className="flex items-center space-x-3">
                    <span className="material-icons text-slate-600">phonelink_setup</span>
                    <span className="text-sm text-slate-800">
                      {user.mfaEnabled ? "Manage 2FA" : "Setup 2FA"}
                    </span>
                  </div>
                </button>
                <button className="w-full text-left p-3 rounded-lg bg-slate-50 hover:bg-slate-100 transition-colors">
                  <div className="flex items-center space-x-3">
                    <span className="material-icons text-slate-600">download</span>
                    <span className="text-sm text-slate-800">Export Data</span>
                  </div>
                </button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Account Information */}
        <Card>
          <CardContent className="p-6">
            <h3 className="text-lg font-semibold text-slate-800 mb-6">Account Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Full Name</label>
                <div className="p-3 bg-slate-50 rounded-lg">
                  <span className="text-slate-800">{user.firstName} {user.lastName}</span>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Email Address</label>
                <div className="p-3 bg-slate-50 rounded-lg">
                  <span className="text-slate-800">{user.email}</span>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Member Since</label>
                <div className="p-3 bg-slate-50 rounded-lg">
                  <span className="text-slate-800">
                    {profile?.createdAt 
                      ? new Date(profile.createdAt).toLocaleDateString()
                      : "Unknown"
                    }
                  </span>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Account Status</label>
                <div className="p-3 bg-slate-50 rounded-lg">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800">
                    <span className="material-icons text-xs mr-1">check_circle</span>
                    Active
                  </span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
