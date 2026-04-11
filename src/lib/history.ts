export type ExamAttempt = {
  id: string;
  testId: string;
  testName: string;
  level: "associate" | "professional";
  score: number;
  correctCount: number;
  totalQuestions: number;
  passed: boolean;
  date: string; // ISO string
};

const HISTORY_KEY = "exam-history";

export function getHistory(): ExamAttempt[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveAttempt(attempt: ExamAttempt): void {
  const history = getHistory();
  history.unshift(attempt);
  localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
}

export function clearHistory(): void {
  localStorage.removeItem(HISTORY_KEY);
}
