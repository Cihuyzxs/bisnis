import { useState, useEffect } from "react";
import { Dashboard } from "@/components/Dashboard";
import { SplashScreen } from "@/components/SplashScreen";
import { AuthPage } from "@/components/auth/AuthPage";
import { useAuth } from "@/hooks/useAuth";

const Index = () => {
  const [showSplash, setShowSplash] = useState(true);
  const { user, isLoading } = useAuth();

  useEffect(() => {
    // Check if user has seen splash before
    const hasSeenSplash = localStorage.getItem('bukaBisnis_hasSeenSplash');
    if (hasSeenSplash) {
      setShowSplash(false);
    }
  }, []);

  const handleSplashComplete = () => {
    localStorage.setItem('bukaBisnis_hasSeenSplash', 'true');
    setShowSplash(false);
  };

  // Show loading while checking auth
  if (isLoading) {
    return <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
        <p className="text-muted-foreground">Memuat...</p>
      </div>
    </div>;
  }

  // Show splash screen if user is logged in and hasn't seen it
  if (user && showSplash) {
    return <SplashScreen onComplete={handleSplashComplete} />;
  }

  // Show auth page if user is not logged in
  if (!user) {
    return <AuthPage />;
  }

  // Show dashboard if user is logged in
  return <Dashboard />;
};

export default Index;
