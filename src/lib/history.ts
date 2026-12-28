import { getTestById } from "../data/tests";

export type ExamAttempt = {
  id: string;
  testId: string;
  testName: string;
  level: string;
  score: number;
  correctCount: number;
  totalQuestions: number;
  passed: boolean;
  date: string; // ISO string
  questionIds?: number[]; // the questions drawn for a shuffled exam
  answers?: Record<number, string>; // not saved by older attempts
};

const HISTORY_KEY = "exam-history";

function readAll(): ExamAttempt[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

// Attempts at tests that were removed from the app stay stored but are not listed.
export function getHistory(): ExamAttempt[] {
  return readAll().filter((a) => getTestById(a.testId));
}

export function getAttempt(id: string): ExamAttempt | undefined {
  return readAll().find((a) => a.id === id);
}

export function saveAttempt(attempt: ExamAttempt): void {
  localStorage.setItem(HISTORY_KEY, JSON.stringify([attempt, ...readAll()]));
}

export function clearHistory(): void {
  localStorage.removeItem(HISTORY_KEY);
}
