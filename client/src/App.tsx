import { useState } from "react";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/theme-provider";
import { SplashScreen } from "@/components/splash-screen";
import { BottomNavigation } from "@/components/bottom-navigation";
import Home from "@/pages/home";
import ProgressPage from "@/pages/progress";
import SavedPage from "@/pages/saved";
import SettingsPage from "@/pages/settings";

function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [currentPage, setCurrentPage] = useState("home");

  if (showSplash) {
    return <SplashScreen onComplete={() => setShowSplash(false)} />;
  }

  const renderCurrentPage = () => {
    switch (currentPage) {
      case "home": return <Home />;
      case "progress": return <ProgressPage />;
      case "saved": return <SavedPage />;
      case "settings": return <SettingsPage />;
      default: return <Home />;
    }
  };

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <TooltipProvider>
          <Toaster />
          {renderCurrentPage()}
          <BottomNavigation 
            currentPage={currentPage} 
            onPageChange={setCurrentPage} 
          />
        </TooltipProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
