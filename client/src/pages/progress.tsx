import { useQuery } from "@tanstack/react-query";
import { TrendingUp, Clock, Target, Award, BookOpen, CheckCircle2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import type { Subject, UserProgress } from "@shared/schema";

export default function ProgressPage() {
  const { data: subjects = [] } = useQuery<Subject[]>({
    queryKey: ["/api/subjects"],
  });

  const { data: userProgress } = useQuery<UserProgress>({
    queryKey: ["/api/progress"],
  });

  const totalChapters = subjects.reduce((sum, subject) => sum + subject.totalChapters, 0);
  const completedChapters = subjects.reduce((sum, subject) => sum + subject.completedChapters, 0);
  const progressPercentage = totalChapters > 0 ? (completedChapters / totalChapters) * 100 : 0;

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 pb-20">
      <header className="bg-white dark:bg-slate-800 shadow-sm border-b border-slate-200 dark:border-slate-700 px-4 py-6">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl flex items-center justify-center">
            <TrendingUp className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">Your Progress</h1>
            <p className="text-slate-600 dark:text-slate-400">Track your learning journey</p>
          </div>
        </div>
      </header>

      <div className="p-4 space-y-6 animate-slide-up">
        {/* Overall Progress */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Target className="w-5 h-5 text-blue-500" />
              <span>Overall Progress</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">Chapters Completed</span>
                  <span className="text-sm text-slate-600 dark:text-slate-400">
                    {completedChapters} / {totalChapters}
                  </span>
                </div>
                <Progress value={progressPercentage} className="h-3" />
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  {progressPercentage.toFixed(1)}% Complete
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Subject Progress */}
        <div className="space-y-4">
          <h2 className="text-lg font-semibold flex items-center space-x-2">
            <BookOpen className="w-5 h-5 text-purple-500" />
            <span>Subject Progress</span>
          </h2>
          
          {subjects.map((subject) => {
            const subjectProgress = (subject.completedChapters / subject.totalChapters) * 100;
            const getSubjectColor = (id: string) => {
              switch (id) {
                case "math": return "text-blue-500 bg-blue-100 dark:bg-blue-900";
                case "science": return "text-green-500 bg-green-100 dark:bg-green-900";
                case "english": return "text-purple-500 bg-purple-100 dark:bg-purple-900";
                default: return "text-slate-500 bg-slate-100 dark:bg-slate-800";
              }
            };

            return (
              <Card key={subject.id}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${getSubjectColor(subject.id)}`}>
                        <span className="font-bold text-sm">{subject.name.charAt(0)}</span>
                      </div>
                      <div>
                        <h3 className="font-semibold">{subject.name}</h3>
                        <p className="text-sm text-slate-500 dark:text-slate-400">{subject.description}</p>
                      </div>
                    </div>
                    <Badge variant="secondary">
                      {subject.completedChapters}/{subject.totalChapters}
                    </Badge>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Progress</span>
                      <span className="text-sm font-medium">{subjectProgress.toFixed(0)}%</span>
                    </div>
                    <Progress value={subjectProgress} className="h-2" />
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Achievements */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Award className="w-5 h-5 text-yellow-500" />
              <span>Achievements</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              {completedChapters > 0 && (
                <div className="flex items-center space-x-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                  <CheckCircle2 className="w-8 h-8 text-green-500" />
                  <div>
                    <div className="font-medium text-sm">First Steps</div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">Completed first chapter</div>
                  </div>
                </div>
              )}
              
              {completedChapters >= 5 && (
                <div className="flex items-center space-x-3 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                  <Award className="w-8 h-8 text-blue-500" />
                  <div>
                    <div className="font-medium text-sm">Learning Streak</div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">5+ chapters completed</div>
                  </div>
                </div>
              )}
              
              {subjects.some(s => s.completedChapters === s.totalChapters) && (
                <div className="flex items-center space-x-3 p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                  <Target className="w-8 h-8 text-purple-500" />
                  <div>
                    <div className="font-medium text-sm">Subject Master</div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">Completed a subject</div>
                  </div>
                </div>
              )}
              
              {completedChapters === 0 && (
                <div className="col-span-2 text-center p-8">
                  <div className="w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Award className="w-8 h-8 text-slate-400" />
                  </div>
                  <p className="text-slate-500 dark:text-slate-400">Complete your first chapter to unlock achievements!</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}