import { Card, CardContent } from "@/components/ui/card";

interface AuthLayoutProps {
  children: React.ReactNode;
}

export function AuthLayout({ children }: AuthLayoutProps) {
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
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="max-w-md mx-auto">
          <Card className="bg-white rounded-xl shadow-lg border border-slate-200">
            <CardContent className="p-8">
              {children}
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
