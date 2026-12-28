import { questionsById } from "../data/questions";
import { SECTION_EXAM_SIZE, SHUFFLED_ID, sectionOfTest } from "../data/tests";

// Questions per exam section, matching the weights in the August 2026 exam guide.
const PER_SECTION: Record<string, number> = { "1": 3, "2": 9, "3": 10, "4": 7, "5": 5, "6": 4, "7": 7 };

const drawKey = (testId: string) => `drawn-${testId}`;

// Tests that pick their questions at random for each attempt.
export function isDrawn(testId: string): boolean {
  return testId === SHUFFLED_ID || sectionOfTest(testId) !== undefined;
}

function shuffle<T>(items: T[]): T[] {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Questions without an objective fall outside the current guide, so they are never drawn.
export function drawIds(testId: string): number[] {
  const section = sectionOfTest(testId);
  const counts = section ? { [section]: SECTION_EXAM_SIZE } : PER_SECTION;
  const pool = Object.values(questionsById);
  const ids = shuffle(
    Object.entries(counts).flatMap(([s, count]) =>
      shuffle(pool.filter((q) => q.objective?.startsWith(`${s}.`))).slice(0, count).map((q) => q.id),
    ),
  );
  sessionStorage.setItem(drawKey(testId), JSON.stringify(ids));
  return ids;
}

// Returns the draw in progress, so a page reload keeps the same questions.
export function currentIds(testId: string): number[] {
  try {
    const ids = JSON.parse(sessionStorage.getItem(drawKey(testId)) ?? "null");
    if (Array.isArray(ids) && ids.length > 0) return ids;
  } catch {}
  return drawIds(testId);
}

export function clearIds(testId: string): void {
  sessionStorage.removeItem(drawKey(testId));
}
