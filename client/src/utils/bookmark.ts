// Bookmark utility functions for saving questions locally
export interface BookmarkedQuestion {
  id: string;
  question: string;
  answer: string;
  subject: string;
  chapter: string;
  type: string;
  difficulty: string;
  savedAt: number;
}

const BOOKMARK_STORAGE_KEY = 'quizmaster-bookmarks';

export function getBookmarkedQuestions(): BookmarkedQuestion[] {
  try {
    const stored = localStorage.getItem(BOOKMARK_STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

export function addBookmark(bookmark: BookmarkedQuestion): void {
  const bookmarks = getBookmarkedQuestions();
  const existing = bookmarks.find(b => b.id === bookmark.id);
  
  if (!existing) {
    bookmarks.push(bookmark);
    localStorage.setItem(BOOKMARK_STORAGE_KEY, JSON.stringify(bookmarks));
  }
}

export function removeBookmark(questionId: string): void {
  const bookmarks = getBookmarkedQuestions();
  const filtered = bookmarks.filter(b => b.id !== questionId);
  localStorage.setItem(BOOKMARK_STORAGE_KEY, JSON.stringify(filtered));
}

export function isBookmarked(questionId: string): boolean {
  const bookmarks = getBookmarkedQuestions();
  return bookmarks.some(b => b.id === questionId);
}