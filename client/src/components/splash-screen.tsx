import { useEffect, useState } from "react";
import { Sparkles, Zap } from "lucide-react";
import logoPath from "@assets/elevate_1754033663836.png";

interface SplashScreenProps {
  onComplete: () => void;
}

export default function SplashScreen({ onComplete }: SplashScreenProps) {
  const [progress, setProgress] = useState(0);
  const [showLogo, setShowLogo] = useState(false);

  useEffect(() => {
    // Show logo after brief delay
    const logoTimer = setTimeout(() => setShowLogo(true), 300);

    // Progress animation
    const progressTimer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressTimer);
          setTimeout(onComplete, 500);
          return 100;
        }
        return prev + 2;
      });
    }, 30);

    return () => {
      clearTimeout(logoTimer);
      clearInterval(progressTimer);
    };
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-50 bg-gradient-to-br from-purple-400 via-pink-400 to-red-400 flex items-center justify-center">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-10 -left-10 w-40 h-40 bg-white/20 rounded-full animate-pulse" />
        <div className="absolute top-1/4 right-10 w-20 h-20 bg-yellow-300/30 rounded-full animate-bounce" style={{ animationDelay: '0.5s' }} />
        <div className="absolute bottom-1/4 left-1/4 w-32 h-32 bg-white/15 rounded-full animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 right-1/4 w-16 h-16 bg-orange-300/40 rounded-full animate-bounce" style={{ animationDelay: '1.5s' }} />
      </div>

      {/* Main content */}
      <div className="text-center text-white relative z-10">
        {/* Logo container */}
        <div className={`mb-8 transition-all duration-1000 ${showLogo ? 'scale-100 opacity-100' : 'scale-75 opacity-0'}`}>
          <div className="relative">
            {/* Glowing background */}
            <div className="absolute inset-0 bg-white/20 rounded-full blur-xl scale-150 animate-pulse" />
            
            {/* Main logo */}
            <div className="relative w-32 h-32 mx-auto">
              <img 
                src={logoPath} 
                alt="Tamariki Quiz" 
                className="w-full h-full object-contain"
              />
              
              {/* Sparkle effects */}
              <Sparkles className="absolute -top-2 -right-2 w-6 h-6 text-yellow-300 animate-spin" style={{ animationDuration: '3s' }} />
              <Zap className="absolute -bottom-2 -left-2 w-5 h-5 text-orange-300 animate-pulse" />
            </div>
          </div>
        </div>

        {/* App name */}
        <div className={`mb-2 transition-all duration-1000 delay-300 ${showLogo ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}>
          <h1 className="text-4xl font-bold tracking-tight mb-2">
            Tamariki Quiz
          </h1>
          <p className="text-white/90 text-lg font-medium">
            Learn • Practice • Excel
          </p>
        </div>

        {/* Progress bar */}
        <div className={`mt-12 w-64 mx-auto transition-all duration-1000 delay-500 ${showLogo ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}>
          <div className="h-1 bg-white/30 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-white to-yellow-300 rounded-full transition-all duration-300 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="text-white/80 text-sm mt-3 font-medium">
            Loading your learning experience...
          </p>
        </div>
      </div>

      {/* Floating particles */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-white/40 rounded-full animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${3 + Math.random() * 2}s`
            }}
          />
        ))}
      </div>
    </div>
  );
}