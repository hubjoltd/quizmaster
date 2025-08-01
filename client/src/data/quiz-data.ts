import { Subject } from "@shared/schema";

// This file exists to provide type definitions and constants
// The actual data comes from the backend API

export const SUBJECT_COLORS = {
  math: "blue",
  science: "green", 
  english: "purple",
} as const;

export const SUBJECT_ICONS = {
  math: "calculator",
  science: "flask",
  english: "book",
} as const;

export const QUESTION_TYPES = {
  multiple_choice: "Multiple Choice",
  true_false: "True/False", 
  fill_blank: "Fill in the Blank",
} as const;

export const QUIZ_MODES = {
  practice: "Practice",
  test: "Test",
} as const;
