import { useState } from 'react';
import { LoginForm } from './LoginForm';
import { RegisterForm } from './RegisterForm';
import { ForgotPasswordForm } from './ForgotPasswordForm';
import { Building2 } from 'lucide-react';
import { ThemeToggle } from '@/components/ui/theme-toggle';

type AuthMode = 'login' | 'register' | 'forgot-password';

export const AuthPage = () => {
  const [mode, setMode] = useState<AuthMode>('login');

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="p-4 border-b">
        <div className="flex items-center justify-between max-w-6xl mx-auto">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-gradient-hero rounded-xl shadow-business">
              <Building2 className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold bg-gradient-hero bg-clip-text text-transparent">
                Buka Bisnis
              </h1>
              <p className="text-xs text-muted-foreground">AI Business Toolkit</p>
            </div>
          </div>
          <ThemeToggle />
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          {mode === 'login' && (
            <LoginForm 
              onSwitchToRegister={() => setMode('register')}
              onSwitchToForgotPassword={() => setMode('forgot-password')}
            />
          )}
          {mode === 'register' && (
            <RegisterForm 
              onSwitchToLogin={() => setMode('login')}
            />
          )}
          {mode === 'forgot-password' && (
            <ForgotPasswordForm 
              onBackToLogin={() => setMode('login')}
            />
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="p-4 text-center text-sm text-muted-foreground border-t">
        <p>&copy; 2024 Buka Bisnis. Platform AI untuk UMKM Indonesia.</p>
      </footer>
    </div>
  );
};