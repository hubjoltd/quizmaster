import { useEffect, useState } from "react";
import { GraduationCap } from "lucide-react";

interface SplashScreenProps {
  onComplete: () => void;
}

export function SplashScreen({ onComplete }: SplashScreenProps) {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
      setTimeout(onComplete, 300); // Wait for fade out animation
    }, 2000);

    return () => clearTimeout(timer);
  }, [onComplete]);

  if (!isVisible) {
    return (
      <div className="fixed inset-0 bg-gradient-to-br from-blue-500 via-purple-600 to-purple-700 flex items-center justify-center z-50 animate-fade-out opacity-0 transition-opacity duration-300" />
    );
  }

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-blue-500 via-purple-600 to-purple-700 flex items-center justify-center z-50">
      <div className="text-center animate-fade-in">
        <div className="w-24 h-24 mx-auto mb-6 bg-white rounded-full flex items-center justify-center shadow-2xl animate-bounce-subtle">
          <GraduationCap className="w-12 h-12 text-blue-500" />
        </div>
        <h1 className="text-4xl font-bold text-white mb-2">QuizMaster</h1>
        <p className="text-purple-100 text-lg">Learn Anywhere, Anytime</p>
        <div className="mt-8">
          <div className="w-12 h-1 bg-white rounded-full mx-auto animate-pulse" />
        </div>
      </div>
    </div>
  );
}
