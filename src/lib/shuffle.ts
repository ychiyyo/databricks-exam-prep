import { questionsById } from "../data/questions";

// Questions per exam section, matching the weights in the August 2026 exam guide.
const PER_SECTION: Record<string, number> = { "1": 3, "2": 9, "3": 10, "4": 7, "5": 5, "6": 4, "7": 7 };

const DRAW_KEY = "shuffled-questions";

function shuffle<T>(items: T[]): T[] {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Questions without an objective fall outside the current guide, so they are never drawn.
export function drawShuffledIds(): number[] {
  const pool = Object.values(questionsById);
  const ids = shuffle(
    Object.entries(PER_SECTION).flatMap(([section, count]) =>
      shuffle(pool.filter((q) => q.objective?.startsWith(`${section}.`))).slice(0, count).map((q) => q.id),
    ),
  );
  sessionStorage.setItem(DRAW_KEY, JSON.stringify(ids));
  return ids;
}

// Returns the draw in progress, so a page reload keeps the same questions.
export function currentShuffledIds(): number[] {
  try {
    const ids = JSON.parse(sessionStorage.getItem(DRAW_KEY) ?? "null");
    if (Array.isArray(ids) && ids.length > 0) return ids;
  } catch {}
  return drawShuffledIds();
}

export function clearShuffledIds(): void {
  sessionStorage.removeItem(DRAW_KEY);
}
