import { type Subject, type QuizSession, type UserProgress } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getSubjects(): Promise<Subject[]>;
  getSubject(id: string): Promise<Subject | undefined>;
  createQuizSession(session: Omit<QuizSession, "id">): Promise<QuizSession>;
  getQuizSession(id: string): Promise<QuizSession | undefined>;
  updateQuizSession(id: string, session: Partial<QuizSession>): Promise<QuizSession | undefined>;
  getUserProgress(): Promise<UserProgress>;
  updateUserProgress(progress: Partial<UserProgress>): Promise<UserProgress>;
}

export class MemStorage implements IStorage {
  private subjects: Map<string, Subject>;
  private quizSessions: Map<string, QuizSession>;
  private userProgress: UserProgress;

  constructor() {
    this.subjects = new Map();
    this.quizSessions = new Map();
    this.userProgress = {
      totalQuizzesTaken: 0,
      totalScore: 0,
      averageScore: 0,
      timeSpent: 0,
      subjectProgress: {},
    };
    
    this.initializeSubjects();
  }

  private initializeSubjects() {
    const subjects: Subject[] = [
      {
        id: "math",
        name: "Mathematics",
        description: "Algebra, Geometry, Calculus",
        icon: "calculator",
        color: "blue",
        totalChapters: 12,
        completedChapters: 3,
        chapters: [
          {
            id: "math-1",
            name: "Basic Algebra",
            description: "Linear equations and expressions",
            estimatedTime: 15,
            isCompleted: true,
            bestScore: 92,
            questions: [
              {
                id: "math-1-1",
                type: "multiple_choice",
                question: "Solve for x: 2x + 5 = 13",
                options: ["x = 3", "x = 4", "x = 4", "x = 6"],
                correctAnswer: "x = 4",
                explanation: "To solve 2x + 5 = 13, subtract 5 from both sides to get 2x = 8, then divide by 2 to get x = 4.",
                points: 2,
                difficulty: "easy",
              },
              {
                id: "math-1-2",
                type: "true_false",
                question: "The square root of 16 is 4.",
                correctAnswer: "true",
                explanation: "Yes, √16 = 4 because 4 × 4 = 16.",
                points: 1,
                difficulty: "easy",
              },
              {
                id: "math-1-3",
                type: "fill_blank",
                question: "The formula for the area of a circle is A = π × ___²",
                correctAnswer: "r",
                explanation: "The area of a circle is A = πr², where r is the radius.",
                points: 3,
                difficulty: "medium",
              },
            ],
          },
          {
            id: "math-2",
            name: "Quadratic Equations",
            description: "Solving and graphing quadratics",
            estimatedTime: 20,
            isCompleted: false,
            questions: [
              {
                id: "math-2-1",
                type: "multiple_choice",
                question: "What is the discriminant of x² - 4x + 3 = 0?",
                options: ["4", "8", "12", "16"],
                correctAnswer: "4",
                explanation: "The discriminant is b² - 4ac = (-4)² - 4(1)(3) = 16 - 12 = 4.",
                points: 2,
                difficulty: "medium",
              },
            ],
          },
          {
            id: "math-3",
            name: "Polynomials",
            description: "Advanced polynomial operations",
            estimatedTime: 25,
            isCompleted: false,
            questions: [
              {
                id: "math-3-1",
                type: "multiple_choice",
                question: "What is the degree of the polynomial 3x⁴ + 2x² - 5x + 1?",
                options: ["2", "3", "4", "5"],
                correctAnswer: "4",
                explanation: "The degree is the highest power of x, which is 4.",
                points: 2,
                difficulty: "medium",
              },
            ],
          },
        ],
      },
      {
        id: "science",
        name: "Science",
        description: "Physics, Chemistry, Biology",
        icon: "flask",
        color: "green",
        totalChapters: 15,
        completedChapters: 5,
        chapters: [
          {
            id: "science-1",
            name: "Basic Physics",
            description: "Motion and forces",
            estimatedTime: 18,
            isCompleted: true,
            bestScore: 88,
            questions: [
              {
                id: "science-1-1",
                type: "multiple_choice",
                question: "What is the unit of force in the SI system?",
                options: ["Joule", "Newton", "Watt", "Pascal"],
                correctAnswer: "Newton",
                explanation: "The Newton (N) is the SI unit of force, named after Isaac Newton.",
                points: 2,
                difficulty: "easy",
              },
            ],
          },
        ],
      },
      {
        id: "english",
        name: "English",
        description: "Grammar, Literature, Writing",
        icon: "book",
        color: "purple",
        totalChapters: 10,
        completedChapters: 2,
        chapters: [
          {
            id: "english-1",
            name: "Grammar Basics",
            description: "Parts of speech and sentence structure",
            estimatedTime: 12,
            isCompleted: true,
            bestScore: 85,
            questions: [
              {
                id: "english-1-1",
                type: "multiple_choice",
                question: "Which of the following is a proper noun?",
                options: ["city", "London", "building", "person"],
                correctAnswer: "London",
                explanation: "London is a proper noun because it's the name of a specific place.",
                points: 2,
                difficulty: "easy",
              },
            ],
          },
        ],
      },
    ];

    subjects.forEach(subject => {
      this.subjects.set(subject.id, subject);
    });
  }

  async getSubjects(): Promise<Subject[]> {
    return Array.from(this.subjects.values());
  }

  async getSubject(id: string): Promise<Subject | undefined> {
    return this.subjects.get(id);
  }

  async createQuizSession(session: Omit<QuizSession, "id">): Promise<QuizSession> {
    const id = randomUUID();
    const newSession: QuizSession = { ...session, id };
    this.quizSessions.set(id, newSession);
    return newSession;
  }

  async getQuizSession(id: string): Promise<QuizSession | undefined> {
    return this.quizSessions.get(id);
  }

  async updateQuizSession(id: string, updates: Partial<QuizSession>): Promise<QuizSession | undefined> {
    const session = this.quizSessions.get(id);
    if (!session) return undefined;

    const updatedSession = { ...session, ...updates };
    this.quizSessions.set(id, updatedSession);
    return updatedSession;
  }

  async getUserProgress(): Promise<UserProgress> {
    return this.userProgress;
  }

  async updateUserProgress(updates: Partial<UserProgress>): Promise<UserProgress> {
    this.userProgress = { ...this.userProgress, ...updates };
    return this.userProgress;
  }
}

export const storage = new MemStorage();
