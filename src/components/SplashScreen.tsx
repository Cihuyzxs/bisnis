import { useState, useEffect } from "react";
import { Sparkles, TrendingUp, Palette } from "lucide-react";

export const SplashScreen = ({ onComplete }: { onComplete: () => void }) => {
  const [progress, setProgress] = useState(0);
  const [currentText, setCurrentText] = useState(0);

  const texts = [
    "Memuat AI Logo Generator...",
    "Menyiapkan Konsultan Bisnis...",
    "Mengaktifkan Review Perusahaan...",
    "Selamat datang di Buka Bisnis!"
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          setTimeout(onComplete, 500);
          return 100;
        }
        return prev + 2;
      });
    }, 50);

    return () => clearInterval(timer);
  }, [onComplete]);

  useEffect(() => {
    const textTimer = setInterval(() => {
      setCurrentText(prev => (prev + 1) % texts.length);
    }, 800);

    return () => clearInterval(textTimer);
  }, []);

  return (
    <div className="fixed inset-0 bg-gradient-hero flex items-center justify-center z-50">
      <div className="text-center space-y-8 px-6">
        {/* Logo Animation */}
        <div className="relative">
          <div className="w-24 h-24 mx-auto bg-white/10 rounded-2xl border border-white/20 flex items-center justify-center backdrop-blur-sm">
            <Sparkles className="w-12 h-12 text-white animate-pulse" />
          </div>
          <div className="absolute -top-2 -right-2 w-6 h-6 bg-accent rounded-full flex items-center justify-center animate-bounce">
            <TrendingUp className="w-3 h-3 text-white" />
          </div>
          <div className="absolute -bottom-2 -left-2 w-6 h-6 bg-secondary rounded-full flex items-center justify-center animate-bounce delay-300">
            <Palette className="w-3 h-3 text-white" />
          </div>
        </div>

        {/* Brand */}
        <div className="space-y-2">
          <h1 className="text-4xl font-bold text-white">
            Buka Bisnis
          </h1>
          <p className="text-white/80 text-lg">
            Platform AI untuk UMKM Indonesia
          </p>
        </div>

        {/* Loading */}
        <div className="space-y-4 max-w-sm mx-auto">
          <div className="w-full bg-white/20 rounded-full h-2 overflow-hidden">
            <div 
              className="h-full bg-white rounded-full transition-all duration-300 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
          
          <p className="text-white/90 text-sm animate-fade-in">
            {texts[currentText]}
          </p>
          
          <div className="text-white/60 text-xs">
            {progress}%
          </div>
        </div>

        {/* Features Preview */}
        <div className="flex justify-center space-x-6 pt-4">
          <div className="text-center space-y-1 opacity-60 hover:opacity-100 transition-opacity">
            <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center mx-auto">
              <Palette className="w-4 h-4 text-white" />
            </div>
            <span className="text-xs text-white/80">Logo AI</span>
          </div>
          <div className="text-center space-y-1 opacity-60 hover:opacity-100 transition-opacity">
            <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center mx-auto">
              <TrendingUp className="w-4 h-4 text-white" />
            </div>
            <span className="text-xs text-white/80">Review</span>
          </div>
          <div className="text-center space-y-1 opacity-60 hover:opacity-100 transition-opacity">
            <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center mx-auto">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <span className="text-xs text-white/80">Konsultan</span>
          </div>
        </div>
      </div>
    </div>
  );
};