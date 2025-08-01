import { useState, useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { 
  Calculator, 
  FlaskConical, 
  Book, 
  ArrowLeft, 
  ArrowRight, 
  Check, 
  X, 
  Clock, 
  Trophy, 
  Star, 
  Flag, 
  Eye,
  Share,
  RotateCcw,
  Moon,
  Sun,
  CheckCircle2,
  Lock,
  Edit
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { useTheme } from "@/hooks/use-theme";
import { queryClient } from "@/lib/queryClient";
import { cn } from "@/lib/utils";
import type { Subject, Chapter, QuizSession, Question, UserProgress } from "@shared/schema";

type AppScreen = "subjects" | "chapters" | "quiz" | "results";
type QuizMode = "practice" | "test";

export default function Home() {
  const { theme, toggleTheme } = useTheme();
  const [currentScreen, setCurrentScreen] = useState<AppScreen>("subjects");
  const [selectedSubject, setSelectedSubject] = useState<Subject | null>(null);
  const [selectedChapter, setSelectedChapter] = useState<Chapter | null>(null);
  const [quizMode, setQuizMode] = useState<QuizMode>("practice");
  const [currentSession, setCurrentSession] = useState<QuizSession | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<Record<string, string>>({});
  const [showFeedback, setShowFeedback] = useState(false);
  const [startTime, setStartTime] = useState<number>(0);

  // Queries
  const { data: subjects = [], isLoading: subjectsLoading } = useQuery<Subject[]>({
    queryKey: ["/api/subjects"],
  });

  const { data: userProgress } = useQuery<UserProgress>({
    queryKey: ["/api/progress"],
  });

  // Mutations
  const createSessionMutation = useMutation({
    mutationFn: async (sessionData: Omit<QuizSession, "id">) => {
      const response = await fetch("/api/quiz-sessions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(sessionData),
      });
      if (!response.ok) throw new Error("Failed to create session");
      return response.json();
    },
    onSuccess: (session) => {
      setCurrentSession(session);
    },
  });

  const updateSessionMutation = useMutation({
    mutationFn: async ({ id, updates }: { id: string; updates: Partial<QuizSession> }) => {
      const response = await fetch(`/api/quiz-sessions/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updates),
      });
      if (!response.ok) throw new Error("Failed to update session");
      return response.json();
    },
  });

  // Event handlers
  const handleSubjectSelect = (subject: Subject) => {
    setSelectedSubject(subject);
    setCurrentScreen("chapters");
  };

  const handleChapterSelect = async (chapter: Chapter) => {
    setSelectedChapter(chapter);
    setStartTime(Date.now());
    
    const sessionData = {
      subjectId: selectedSubject!.id,
      chapterId: chapter.id,
      mode: quizMode,
      questions: chapter.questions,
      answers: [],
      currentQuestionIndex: 0,
      startTime: Date.now(),
      score: 0,
      isCompleted: false,
    };

    createSessionMutation.mutate(sessionData);
    setCurrentScreen("quiz");
  };

  const handleAnswerSelect = (questionId: string, answer: string) => {
    setUserAnswers(prev => ({ ...prev, [questionId]: answer }));
    
    if (quizMode === "practice") {
      setShowFeedback(true);
    }
  };

  const handleNextQuestion = () => {
    if (!currentSession) return;

    const currentQuestion = currentSession.questions[currentQuestionIndex];
    const userAnswer = userAnswers[currentQuestion.id];
    const isCorrect = userAnswer === currentQuestion.correctAnswer;

    const answerData = {
      questionId: currentQuestion.id,
      userAnswer: userAnswer || "",
      isCorrect,
      timeSpent: Date.now() - startTime,
    };

    const updatedAnswers = [...currentSession.answers, answerData];
    const newScore = currentSession.score + (isCorrect ? currentQuestion.points : 0);

    if (currentQuestionIndex < currentSession.questions.length - 1) {
      // Move to next question
      setCurrentQuestionIndex(prev => prev + 1);
      setShowFeedback(false);
      setStartTime(Date.now());
      
      updateSessionMutation.mutate({
        id: currentSession.id,
        updates: {
          currentQuestionIndex: currentQuestionIndex + 1,
          answers: updatedAnswers,
          score: newScore,
        },
      });
    } else {
      // Quiz completed
      const finalSession = {
        ...currentSession,
        answers: updatedAnswers,
        score: newScore,
        endTime: Date.now(),
        isCompleted: true,
      };
      
      updateSessionMutation.mutate({
        id: currentSession.id,
        updates: {
          answers: updatedAnswers,
          score: newScore,
          endTime: Date.now(),
          isCompleted: true,
        },
      });
      
      setCurrentSession(finalSession);
      setCurrentScreen("results");
    }
  };

  const handlePreviousQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
      setShowFeedback(false);
    }
  };

  const handleRetakeQuiz = () => {
    setCurrentQuestionIndex(0);
    setUserAnswers({});
    setShowFeedback(false);
    if (selectedChapter) {
      handleChapterSelect(selectedChapter);
    }
  };

  const getSubjectIcon = (subjectId: string) => {
    switch (subjectId) {
      case "math": return Calculator;
      case "science": return FlaskConical;
      case "english": return Book;
      default: return Book;
    }
  };

  const getSubjectGradient = (subjectId: string) => {
    switch (subjectId) {
      case "math": return "from-blue-500 to-blue-600";
      case "science": return "from-green-500 to-emerald-600";
      case "english": return "from-purple-500 to-purple-600";
      default: return "from-gray-500 to-gray-600";
    }
  };

  const renderHeader = () => (
    <header className="bg-white dark:bg-slate-800 shadow-sm border-b border-slate-200 dark:border-slate-700 px-4 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
            <Trophy className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold">QuizMaster</h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              {currentScreen === "subjects" && "Choose Subject"}
              {currentScreen === "chapters" && selectedSubject?.name}
              {currentScreen === "quiz" && selectedChapter?.name}
              {currentScreen === "results" && "Quiz Complete"}
            </p>
          </div>
        </div>
        <div className="flex items-center space-x-3">
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            className="w-10 h-10 rounded-full"
          >
            {theme === "dark" ? (
              <Sun className="w-5 h-5 text-yellow-400" />
            ) : (
              <Moon className="w-5 h-5 text-slate-600" />
            )}
          </Button>
          <div className="flex items-center space-x-2 bg-slate-100 dark:bg-slate-700 rounded-full px-3 py-2">
            <Trophy className="w-4 h-4 text-yellow-500" />
            <span className="text-sm font-medium">{userProgress?.totalScore || 0}</span>
          </div>
        </div>
      </div>
    </header>
  );

  const renderSubjectSelection = () => (
    <section className="p-4 animate-slide-up">
      <div className="mb-6">
        <h2 className="text-2xl font-bold mb-2">Choose Your Subject</h2>
        <p className="text-slate-600 dark:text-slate-400">Select a subject to start your learning journey</p>
      </div>

      <div className="grid gap-4">
        {subjects.map((subject: Subject) => {
          const Icon = getSubjectIcon(subject.id);
          const gradient = getSubjectGradient(subject.id);
          
          return (
            <Card
              key={subject.id}
              className={cn(
                "cursor-pointer transition-all duration-300 hover:shadow-xl",
                `bg-gradient-to-r ${gradient} text-white border-0`
              )}
              onClick={() => handleSubjectSelect(subject)}
            >
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-white bg-opacity-20 rounded-xl flex items-center justify-center">
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold">{subject.name}</h3>
                      <p className="text-white/80">{subject.description}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold">{subject.totalChapters}</div>
                    <div className="text-sm text-white/80">Chapters</div>
                  </div>
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-green-300 rounded-full" />
                    <span className="text-sm">{subject.completedChapters} completed</span>
                  </div>
                  <ArrowRight className="w-5 h-5" />
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="mt-8 grid grid-cols-2 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center">
                <Check className="w-5 h-5 text-green-600 dark:text-green-400" />
              </div>
              <div>
                <div className="text-2xl font-bold">{userProgress?.totalQuizzesTaken || 0}</div>
                <div className="text-sm text-slate-500 dark:text-slate-400">Quizzes Taken</div>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-yellow-100 dark:bg-yellow-900 rounded-lg flex items-center justify-center">
                <Star className="w-5 h-5 text-yellow-600 dark:text-yellow-400" />
              </div>
              <div>
                <div className="text-2xl font-bold">{userProgress?.averageScore || 0}%</div>
                <div className="text-sm text-slate-500 dark:text-slate-400">Avg. Score</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );

  const renderChapterSelection = () => (
    <section className="p-4 animate-slide-up">
      <div className="flex items-center space-x-3 mb-6">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setCurrentScreen("subjects")}
          className="w-10 h-10 rounded-full"
        >
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div>
          <h2 className="text-2xl font-bold">{selectedSubject?.name}</h2>
          <p className="text-slate-600 dark:text-slate-400">Choose a chapter to practice</p>
        </div>
      </div>

      <Card className="mb-6">
        <CardContent className="p-4">
          <h3 className="text-lg font-semibold mb-3">Quiz Mode</h3>
          <div className="grid grid-cols-2 gap-3">
            <Button
              variant={quizMode === "practice" ? "default" : "outline"}
              onClick={() => setQuizMode("practice")}
              className="h-auto p-3 flex-col"
            >
              <div className="flex items-center space-x-2 mb-1">
                <CheckCircle2 className="w-4 h-4" />
                <span className="font-medium">Practice</span>
              </div>
              <div className="text-xs opacity-75">Instant feedback</div>
            </Button>
            <Button
              variant={quizMode === "test" ? "default" : "outline"}
              onClick={() => setQuizMode("test")}
              className="h-auto p-3 flex-col"
            >
              <div className="flex items-center space-x-2 mb-1">
                <Clock className="w-4 h-4" />
                <span className="font-medium">Test</span>
              </div>
              <div className="text-xs opacity-75">Results at end</div>
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="space-y-3">
        {selectedSubject?.chapters.map((chapter, index) => (
          <Card
            key={chapter.id}
            className={cn(
              "cursor-pointer transition-colors",
              chapter.isCompleted
                ? "hover:bg-slate-50 dark:hover:bg-slate-700"
                : index === 0 || selectedSubject.chapters[index - 1]?.isCompleted
                ? "hover:bg-slate-50 dark:hover:bg-slate-700"
                : "opacity-50 cursor-not-allowed"
            )}
            onClick={() => {
              if (chapter.isCompleted || index === 0 || selectedSubject.chapters[index - 1]?.isCompleted) {
                handleChapterSelect(chapter);
              }
            }}
          >
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className={cn(
                    "w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold",
                    chapter.isCompleted
                      ? getSubjectGradient(selectedSubject.id).replace("bg-gradient-to-r", "bg-gradient-to-r")
                      : index === 0 || selectedSubject.chapters[index - 1]?.isCompleted
                      ? getSubjectGradient(selectedSubject.id).replace("bg-gradient-to-r", "bg-gradient-to-r")
                      : "bg-slate-200 dark:bg-slate-600 text-slate-600 dark:text-slate-400"
                  )}>
                    {chapter.isCompleted ? <Check className="w-6 h-6" /> : 
                     index === 0 || selectedSubject.chapters[index - 1]?.isCompleted ? index + 1 : 
                     <Lock className="w-6 h-6" />}
                  </div>
                  <div>
                    <h4 className="font-semibold">{chapter.name}</h4>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{chapter.description}</p>
                    <div className="flex items-center space-x-3 mt-1">
                      <Badge variant="secondary" className="text-xs">
                        {chapter.questions.length} questions
                      </Badge>
                      <span className="text-xs text-slate-500 dark:text-slate-400">
                        ~{chapter.estimatedTime} min
                      </span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  {chapter.isCompleted && (
                    <>
                      <div className="w-8 h-8 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mb-2">
                        <Check className="w-4 h-4 text-green-600 dark:text-green-400" />
                      </div>
                      <div className="text-sm font-medium text-green-600 dark:text-green-400">
                        {chapter.bestScore}%
                      </div>
                    </>
                  )}
                  {!chapter.isCompleted && (index === 0 || selectedSubject.chapters[index - 1]?.isCompleted) && (
                    <div className="w-8 h-8 bg-yellow-100 dark:bg-yellow-900 rounded-full flex items-center justify-center mb-2">
                      <Star className="w-4 h-4 text-yellow-600 dark:text-yellow-400" />
                    </div>
                  )}
                  {!chapter.isCompleted && index > 0 && !selectedSubject.chapters[index - 1]?.isCompleted && (
                    <div className="w-8 h-8 bg-slate-100 dark:bg-slate-700 rounded-full flex items-center justify-center mb-2">
                      <Lock className="w-4 h-4 text-slate-400 dark:text-slate-500" />
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );

  const renderQuizInterface = () => {
    if (!currentSession || !currentSession.questions[currentQuestionIndex]) {
      return <div>Loading...</div>;
    }

    const currentQuestion = currentSession.questions[currentQuestionIndex];
    const progress = ((currentQuestionIndex + 1) / currentSession.questions.length) * 100;
    const userAnswer = userAnswers[currentQuestion.id];

    return (
      <section className="animate-slide-up">
        <div className="bg-white dark:bg-slate-800 shadow-sm border-b border-slate-200 dark:border-slate-700 px-4 py-4">
          <div className="flex items-center justify-between mb-3">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setCurrentScreen("chapters")}
              className="w-10 h-10 rounded-full"
            >
              <X className="w-5 h-5" />
            </Button>
            <div className="text-center">
              <div className="text-sm text-slate-500 dark:text-slate-400">
                Question {currentQuestionIndex + 1} of {currentSession.questions.length}
              </div>
              <div className="text-lg font-semibold">{selectedChapter?.name}</div>
            </div>
            <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center">
              <Clock className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            </div>
          </div>
          <Progress value={progress} className="w-full" />
        </div>

        <div className="p-4">
          <Card className="mb-6">
            <CardContent className="p-6">
              <div className="mb-6">
                <div className="flex items-center space-x-2 mb-3">
                  <Badge variant="outline">
                    {currentQuestion.type === "multiple_choice" && "Multiple Choice"}
                    {currentQuestion.type === "true_false" && "True/False"}
                    {currentQuestion.type === "fill_blank" && "Fill in the Blank"}
                  </Badge>
                  <Badge variant="secondary">{currentQuestion.points} points</Badge>
                </div>
                <h3 className="text-xl font-semibold leading-relaxed">
                  {currentQuestion.question}
                </h3>
              </div>

              {currentQuestion.type === "multiple_choice" && (
                <RadioGroup
                  value={userAnswer}
                  onValueChange={(value) => handleAnswerSelect(currentQuestion.id, value)}
                  className="space-y-3"
                >
                  {currentQuestion.options?.map((option, index) => {
                    const optionKey = String.fromCharCode(65 + index);
                    const isSelected = userAnswer === option;
                    const isCorrect = option === currentQuestion.correctAnswer;
                    const shouldShowFeedback = showFeedback && quizMode === "practice";
                    
                    return (
                      <div
                        key={index}
                        className={cn(
                          "flex items-center p-4 rounded-xl border-2 transition-colors",
                          shouldShowFeedback && isCorrect
                            ? "border-green-500 bg-green-50 dark:bg-green-900"
                            : shouldShowFeedback && isSelected && !isCorrect
                            ? "border-red-500 bg-red-50 dark:bg-red-900"
                            : isSelected
                            ? "border-blue-500 bg-blue-50 dark:bg-blue-900"
                            : "border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 hover:bg-slate-100 dark:hover:bg-slate-600"
                        )}
                      >
                        <RadioGroupItem value={option} id={`option-${index}`} className="mr-4" />
                        <Label htmlFor={`option-${index}`} className="flex-1 cursor-pointer text-lg">
                          {optionKey}) {option}
                        </Label>
                        {shouldShowFeedback && isCorrect && (
                          <Check className="w-5 h-5 text-green-600 dark:text-green-400" />
                        )}
                        {shouldShowFeedback && isSelected && !isCorrect && (
                          <X className="w-5 h-5 text-red-600 dark:text-red-400" />
                        )}
                      </div>
                    );
                  })}
                </RadioGroup>
              )}

              {currentQuestion.type === "true_false" && (
                <div className="grid grid-cols-2 gap-4">
                  <Button
                    variant={userAnswer === "true" ? "default" : "outline"}
                    onClick={() => handleAnswerSelect(currentQuestion.id, "true")}
                    className="p-6 h-auto flex-col"
                  >
                    <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center mb-3">
                      <Check className="w-6 h-6 text-white" />
                    </div>
                    <span className="text-lg font-semibold">True</span>
                  </Button>
                  <Button
                    variant={userAnswer === "false" ? "default" : "outline"}
                    onClick={() => handleAnswerSelect(currentQuestion.id, "false")}
                    className="p-6 h-auto flex-col"
                  >
                    <div className="w-12 h-12 bg-slate-400 dark:bg-slate-500 rounded-full flex items-center justify-center mb-3">
                      <X className="w-6 h-6 text-white" />
                    </div>
                    <span className="text-lg font-semibold">False</span>
                  </Button>
                </div>
              )}

              {currentQuestion.type === "fill_blank" && (
                <div className="space-y-4">
                  <Input
                    placeholder="Type your answer here..."
                    value={userAnswer || ""}
                    onChange={(e) => handleAnswerSelect(currentQuestion.id, e.target.value)}
                    className="text-lg p-4"
                  />
                </div>
              )}

              {showFeedback && quizMode === "practice" && (
                <div className={cn(
                  "mt-6 p-4 rounded-xl border",
                  userAnswer === currentQuestion.correctAnswer
                    ? "bg-green-50 dark:bg-green-900 border-green-200 dark:border-green-700"
                    : "bg-red-50 dark:bg-red-900 border-red-200 dark:border-red-700"
                )}>
                  <div className="flex items-start space-x-3">
                    <div className={cn(
                      "w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0",
                      userAnswer === currentQuestion.correctAnswer
                        ? "bg-green-500"
                        : "bg-red-500"
                    )}>
                      {userAnswer === currentQuestion.correctAnswer ? (
                        <Check className="w-4 h-4 text-white" />
                      ) : (
                        <X className="w-4 h-4 text-white" />
                      )}
                    </div>
                    <div>
                      <h4 className={cn(
                        "font-semibold mb-1",
                        userAnswer === currentQuestion.correctAnswer
                          ? "text-green-700 dark:text-green-300"
                          : "text-red-700 dark:text-red-300"
                      )}>
                        {userAnswer === currentQuestion.correctAnswer ? "Correct!" : "Incorrect"}
                      </h4>
                      <p className={cn(
                        "text-sm",
                        userAnswer === currentQuestion.correctAnswer
                          ? "text-green-700 dark:text-green-300"
                          : "text-red-700 dark:text-red-300"
                      )}>
                        {currentQuestion.explanation}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          <div className="flex items-center justify-between">
            <Button
              variant="outline"
              onClick={handlePreviousQuestion}
              disabled={currentQuestionIndex === 0}
              className="flex items-center space-x-2"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Previous</span>
            </Button>

            <div className="flex items-center space-x-3">
              <Button variant="ghost" size="icon">
                <Flag className="w-5 h-5" />
              </Button>
              <Button
                onClick={handleNextQuestion}
                disabled={!userAnswer}
                className="flex items-center space-x-2"
              >
                <span>
                  {currentQuestionIndex === currentSession.questions.length - 1 ? "Finish" : "Next"}
                </span>
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </section>
    );
  };

  const renderResultsScreen = () => {
    if (!currentSession) return null;

    const totalQuestions = currentSession.questions.length;
    const correctAnswers = currentSession.answers.filter(a => a.isCorrect).length;
    const percentage = Math.round((correctAnswers / totalQuestions) * 100);
    const timeSpent = currentSession.endTime ? 
      new Date(currentSession.endTime - currentSession.startTime).toISOString().substr(14, 5) : "0:00";

    return (
      <section className="p-4 animate-slide-up">
        <div className="text-center mb-8">
          <div className="w-24 h-24 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4 animate-bounce-subtle">
            <Trophy className="w-12 h-12 text-white" />
          </div>
          <h2 className="text-3xl font-bold mb-2">Quiz Complete!</h2>
          <p className="text-slate-600 dark:text-slate-400">
            Great job on completing {selectedChapter?.name}
          </p>
        </div>

        <Card className="bg-gradient-to-r from-green-500 to-emerald-600 text-white mb-6">
          <CardContent className="p-6 text-center">
            <div className="text-5xl font-bold mb-2">{percentage}%</div>
            <div className="text-xl mb-4">Your Score</div>
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-2xl font-bold">{correctAnswers}</div>
                <div className="text-sm opacity-90">Correct</div>
              </div>
              <div>
                <div className="text-2xl font-bold">{totalQuestions - correctAnswers}</div>
                <div className="text-sm opacity-90">Incorrect</div>
              </div>
              <div>
                <div className="text-2xl font-bold">{timeSpent}</div>
                <div className="text-sm opacity-90">Time</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="mb-6">
          <CardContent className="p-6">
            <h3 className="text-lg font-semibold mb-4">Performance by Question Type</h3>
            <div className="space-y-4">
              {["multiple_choice", "true_false", "fill_blank"].map(type => {
                const typeQuestions = currentSession.questions.filter(q => q.type === type);
                const typeCorrect = currentSession.answers.filter(a => 
                  a.isCorrect && currentSession.questions.find(q => q.id === a.questionId)?.type === type
                ).length;
                
                if (typeQuestions.length === 0) return null;

                const typePercentage = (typeCorrect / typeQuestions.length) * 100;
                
                return (
                  <div key={type} className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className={cn(
                        "w-8 h-8 rounded-lg flex items-center justify-center",
                        type === "multiple_choice" ? "bg-blue-100 dark:bg-blue-900" :
                        type === "true_false" ? "bg-purple-100 dark:bg-purple-900" :
                        "bg-orange-100 dark:bg-orange-900"
                      )}>
                        {type === "multiple_choice" && <Check className="w-4 h-4 text-blue-600 dark:text-blue-400" />}
                        {type === "true_false" && <CheckCircle2 className="w-4 h-4 text-purple-600 dark:text-purple-400" />}
                        {type === "fill_blank" && <Edit className="w-4 h-4 text-orange-600 dark:text-orange-400" />}
                      </div>
                      <span>
                        {type === "multiple_choice" && "Multiple Choice"}
                        {type === "true_false" && "True/False"}
                        {type === "fill_blank" && "Fill in the Blank"}
                      </span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-32 bg-slate-200 dark:bg-slate-700 rounded-full h-2">
                        <div 
                          className={cn(
                            "h-2 rounded-full",
                            type === "multiple_choice" ? "bg-blue-500" :
                            type === "true_false" ? "bg-purple-500" :
                            "bg-orange-500"
                          )}
                          style={{ width: `${typePercentage}%` }}
                        />
                      </div>
                      <span className="text-sm font-medium w-12">
                        {typeCorrect}/{typeQuestions.length}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        <div className="space-y-3">
          <Button
            onClick={handleRetakeQuiz}
            className="w-full h-12 text-lg font-semibold"
          >
            <RotateCcw className="w-5 h-5 mr-2" />
            Retake Quiz
          </Button>

          <div className="grid grid-cols-2 gap-3">
            <Button variant="outline" className="h-12">
              <Eye className="w-5 h-5 mr-2" />
              Review
            </Button>
            <Button variant="outline" className="h-12">
              <Share className="w-5 h-5 mr-2" />
              Share
            </Button>
          </div>

          <Button
            variant="ghost"
            onClick={() => setCurrentScreen("chapters")}
            className="w-full h-12"
          >
            Back to Chapters
          </Button>
        </div>
      </section>
    );
  };

  if (subjectsLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-slate-600 dark:text-slate-400">Loading subjects...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-20">
      {renderHeader()}
      
      {currentScreen === "subjects" && renderSubjectSelection()}
      {currentScreen === "chapters" && renderChapterSelection()}
      {currentScreen === "quiz" && renderQuizInterface()}
      {currentScreen === "results" && renderResultsScreen()}
    </div>
  );
}
