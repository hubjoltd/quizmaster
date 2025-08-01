import { useState } from "react";
import { Bookmark, Search, Filter, BookOpen, Clock, Star, Trash2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

// Mock saved items for demonstration - in real app this would come from localStorage or backend
const savedItems = [
  {
    id: "math-1-1",
    question: "Solve for x: 2x + 5 = 13",
    answer: "x = 4",
    subject: "Mathematics",
    chapter: "Basic Algebra",
    type: "multiple_choice",
    difficulty: "easy",
    savedAt: Date.now() - 86400000, // 1 day ago
  },
  {
    id: "science-1-1", 
    question: "What is the unit of force in the SI system?",
    answer: "Newton",
    subject: "Science",
    chapter: "Basic Physics",
    type: "multiple_choice",
    difficulty: "easy",
    savedAt: Date.now() - 172800000, // 2 days ago
  },
];

export default function SavedPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("all");

  const filteredItems = savedItems.filter(item => {
    const matchesSearch = item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         item.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         item.chapter.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesFilter = selectedFilter === "all" || item.subject.toLowerCase() === selectedFilter;
    
    return matchesSearch && matchesFilter;
  });

  const getSubjectColor = (subject: string) => {
    switch (subject.toLowerCase()) {
      case "mathematics": return "bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400";
      case "science": return "bg-green-100 dark:bg-green-900 text-green-600 dark:text-green-400";
      case "english": return "bg-purple-100 dark:bg-purple-900 text-purple-600 dark:text-purple-400";
      default: return "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400";
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "easy": return "bg-green-100 dark:bg-green-900 text-green-600 dark:text-green-400";
      case "medium": return "bg-yellow-100 dark:bg-yellow-900 text-yellow-600 dark:text-yellow-400";
      case "hard": return "bg-red-100 dark:bg-red-900 text-red-600 dark:text-red-400";
      default: return "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400";
    }
  };

  const formatTimeAgo = (timestamp: number) => {
    const now = Date.now();
    const diff = now - timestamp;
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor(diff / (1000 * 60 * 60));
    
    if (days > 0) return `${days}d ago`;
    if (hours > 0) return `${hours}h ago`;
    return 'Just now';
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 pb-20">
      <header className="bg-white dark:bg-slate-800 shadow-sm border-b border-slate-200 dark:border-slate-700 px-4 py-6">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-red-600 rounded-xl flex items-center justify-center">
            <Bookmark className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">Saved Questions</h1>
            <p className="text-slate-600 dark:text-slate-400">Review your bookmarked questions</p>
          </div>
        </div>
      </header>

      <div className="p-4 space-y-4 animate-slide-up">
        {/* Search and Filter */}
        <div className="space-y-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <Input
              placeholder="Search saved questions..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          
          <div className="flex items-center space-x-2 overflow-x-auto pb-2">
            <Filter className="w-4 h-4 text-slate-500 flex-shrink-0" />
            <Button
              variant={selectedFilter === "all" ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedFilter("all")}
              className="flex-shrink-0"
            >
              All
            </Button>
            <Button
              variant={selectedFilter === "mathematics" ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedFilter("mathematics")}
              className="flex-shrink-0"
            >
              Math
            </Button>
            <Button
              variant={selectedFilter === "science" ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedFilter("science")}
              className="flex-shrink-0"
            >
              Science
            </Button>
            <Button
              variant={selectedFilter === "english" ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedFilter("english")}
              className="flex-shrink-0"
            >
              English
            </Button>
          </div>
        </div>

        {/* Saved Items */}
        {filteredItems.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-20 h-20 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4">
              <Bookmark className="w-10 h-10 text-slate-400" />
            </div>
            <h3 className="text-lg font-semibold mb-2">
              {searchQuery || selectedFilter !== "all" ? "No matching questions" : "No saved questions yet"}
            </h3>
            <p className="text-slate-500 dark:text-slate-400 mb-4">
              {searchQuery || selectedFilter !== "all" 
                ? "Try adjusting your search or filter"
                : "Bookmark questions while taking quizzes to review them later"
              }
            </p>
            {(searchQuery || selectedFilter !== "all") && (
              <Button
                onClick={() => {
                  setSearchQuery("");
                  setSelectedFilter("all");
                }}
                variant="outline"
              >
                Clear filters
              </Button>
            )}
          </div>
        ) : (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-500 dark:text-slate-400">
                {filteredItems.length} saved question{filteredItems.length !== 1 ? 's' : ''}
              </span>
            </div>

            {filteredItems.map((item) => (
              <Card key={item.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <Badge className={cn("text-xs", getSubjectColor(item.subject))}>
                          {item.subject}
                        </Badge>
                        <Badge variant="outline" className="text-xs">
                          {item.chapter}
                        </Badge>
                        <Badge className={cn("text-xs", getDifficultyColor(item.difficulty))}>
                          {item.difficulty}
                        </Badge>
                      </div>
                      
                      <h3 className="font-medium mb-2 leading-relaxed">
                        {item.question}
                      </h3>
                      
                      <div className="flex items-center space-x-2 text-sm text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/20 rounded-lg px-3 py-2">
                        <Star className="w-4 h-4" />
                        <span className="font-medium">Answer: {item.answer}</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2 ml-4">
                      <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center space-x-1">
                        <Clock className="w-3 h-3" />
                        <span>{formatTimeAgo(item.savedAt)}</span>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="w-8 h-8 text-slate-400 hover:text-red-500"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}