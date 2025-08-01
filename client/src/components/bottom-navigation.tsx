import { Home, TrendingUp, Bookmark, Settings } from "lucide-react";
import { cn } from "@/lib/utils";

interface BottomNavigationProps {
  currentPage: string;
  onPageChange: (page: string) => void;
}

export function BottomNavigation({ currentPage, onPageChange }: BottomNavigationProps) {
  const navItems = [
    { id: "home", label: "Home", icon: Home },
    { id: "progress", label: "Progress", icon: TrendingUp },
    { id: "saved", label: "Saved", icon: Bookmark },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white/80 dark:bg-slate-900/80 backdrop-blur-lg border-t border-slate-200/50 dark:border-slate-700/50 px-4 py-3 z-40">
      <div className="flex items-center justify-around relative">
        {/* Active indicator background */}
        <div 
          className={cn(
            "absolute top-1/2 -translate-y-1/2 w-16 h-12 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-2xl transition-all duration-500 ease-out",
            currentPage === "home" && "translate-x-[-75px]",
            currentPage === "progress" && "translate-x-[-25px]", 
            currentPage === "saved" && "translate-x-[25px]",
            currentPage === "settings" && "translate-x-[75px]"
          )}
        />
        
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentPage === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => onPageChange(item.id)}
              className={cn(
                "relative flex flex-col items-center space-y-1 p-3 transition-all duration-300 ease-out group",
                "hover:scale-110 active:scale-95"
              )}
            >
              <div className={cn(
                "relative w-6 h-6 flex items-center justify-center transition-all duration-300",
                isActive && "animate-bounce-subtle"
              )}>
                <Icon className={cn(
                  "w-5 h-5 transition-all duration-300",
                  isActive 
                    ? "text-blue-500 scale-110" 
                    : "text-slate-400 dark:text-slate-500 group-hover:text-slate-600 dark:group-hover:text-slate-400 group-hover:scale-110"
                )} />
                
                {/* Active dot indicator */}
                {isActive && (
                  <div className="absolute -bottom-1 w-1 h-1 bg-blue-500 rounded-full animate-pulse" />
                )}
              </div>
              
              <span className={cn(
                "text-xs font-medium transition-all duration-300",
                isActive 
                  ? "text-blue-500 scale-105" 
                  : "text-slate-400 dark:text-slate-500 group-hover:text-slate-600 dark:group-hover:text-slate-400"
              )}>
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
