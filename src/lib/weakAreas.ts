import type { Question } from "../data/questions";
import { studySections, type StudySection } from "../data/study";

export type Result = { question: Question; userAnswer: string; isCorrect: boolean };

export type WeakArea = {
  objective: string;
  title: string;
  section: StudySection;
  notes: string;
  correct: number;
  total: number;
  missed: Result[];
};

export type WeakAreaReport = {
  areas: WeakArea[]; // most missed first
  other: Result[]; // missed questions outside the current exam guide
  sections: { section: StudySection; correct: number; total: number }[];
};

const objectives = studySections.flatMap((section) =>
  section.notes
    .split(/^### /m)
    .slice(1)
    .flatMap((part) => {
      const [heading, ...rest] = part.split("\n");
      const ids = heading.match(/\d\.\d/g) ?? [];
      const title = heading.replace(/^[\d. ]+(and [\d.]+ )?/, "");
      // Headings such as "6.1 and 6.2" share one set of notes, so they share one key.
      return ids.map((id) => ({ id: String(id), key: String(ids[0]), title, notes: rest.join("\n").trim(), section }));
    }),
);

export function analyzeResults(results: Result[]): WeakAreaReport {
  const areas = new Map<string, WeakArea>();
  const other: Result[] = [];
  for (const r of results) {
    const o = objectives.find((x) => x.id === r.question.objective);
    if (!o) {
      if (!r.isCorrect) other.push(r);
      continue;
    }
    const area: WeakArea = areas.get(o.key) ?? {
      objective: o.key, title: o.title, section: o.section, notes: o.notes, correct: 0, total: 0, missed: [],
    };
    area.total++;
    if (r.isCorrect) area.correct++;
    else area.missed.push(r);
    areas.set(o.key, area);
  }
  const all = [...areas.values()];
  return {
    areas: all
      .filter((a) => a.missed.length)
      .sort((a, b) =>
        b.missed.length - a.missed.length || a.correct / a.total - b.correct / b.total || b.section.weight - a.section.weight),
    other,
    sections: studySections
      .map((section) => {
        const mine = all.filter((a) => a.section === section);
        return {
          section,
          correct: mine.reduce((n, a) => n + a.correct, 0),
          total: mine.reduce((n, a) => n + a.total, 0),
        };
      })
      .filter((s) => s.total > 0),
  };
}
