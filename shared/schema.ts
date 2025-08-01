import { z } from "zod";

export const questionSchema = z.object({
  id: z.string(),
  type: z.enum(["multiple_choice", "true_false", "fill_blank"]),
  question: z.string(),
  options: z.array(z.string()).optional(),
  correctAnswer: z.string(),
  explanation: z.string(),
  points: z.number(),
  difficulty: z.enum(["easy", "medium", "hard"]),
});

export const chapterSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string(),
  questions: z.array(questionSchema),
  estimatedTime: z.number(),
  isCompleted: z.boolean().default(false),
  bestScore: z.number().optional(),
});

export const subjectSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string(),
  icon: z.string(),
  color: z.string(),
  chapters: z.array(chapterSchema),
  totalChapters: z.number(),
  completedChapters: z.number().default(0),
});

export const quizSessionSchema = z.object({
  id: z.string(),
  subjectId: z.string(),
  chapterId: z.string(),
  mode: z.enum(["practice", "test"]),
  questions: z.array(questionSchema),
  answers: z.array(z.object({
    questionId: z.string(),
    userAnswer: z.string(),
    isCorrect: z.boolean(),
    timeSpent: z.number(),
  })),
  currentQuestionIndex: z.number().default(0),
  startTime: z.number(),
  endTime: z.number().optional(),
  score: z.number().default(0),
  isCompleted: z.boolean().default(false),
});

export const userProgressSchema = z.object({
  totalQuizzesTaken: z.number().default(0),
  totalScore: z.number().default(0),
  averageScore: z.number().default(0),
  timeSpent: z.number().default(0),
  subjectProgress: z.record(z.object({
    completedChapters: z.number().default(0),
    totalQuestions: z.number().default(0),
    correctAnswers: z.number().default(0),
    averageScore: z.number().default(0),
  })),
});

export type Question = z.infer<typeof questionSchema>;
export type Chapter = z.infer<typeof chapterSchema>;
export type Subject = z.infer<typeof subjectSchema>;
export type QuizSession = z.infer<typeof quizSessionSchema>;
export type UserProgress = z.infer<typeof userProgressSchema>;
