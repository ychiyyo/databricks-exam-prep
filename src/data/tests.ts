import { questionsById } from "./questions";
import { aug2026Order } from "./questions-aug-2026";
import { studySections } from "./study";

export type MockTest = {
  id: string;
  name: string;
  level: "associate";
  questionIds: number[];
  passingRate: number;
  totalQuestions: number;
  note?: string;
};

export const SHUFFLED_ID = "shuffled";

export const mockTests: MockTest[] = [
  {
    id: "associate-aug-2026",
    name: "Associate Mock Exam: August 2026 Guide",
    level: "associate",
    questionIds: aug2026Order,
    passingRate: 0.75,
    totalQuestions: 45,
    note: "Matches the current exam sections and weights",
  },
  {
    id: SHUFFLED_ID,
    name: "Shuffled Mock Exam",
    level: "associate",
    questionIds: [], // drawn for each attempt, see lib/shuffle.ts
    passingRate: 0.75,
    totalQuestions: 45,
    note: "A new random mix from all the tests, weighted to the current exam sections",
  },
  {
    id: "associate-1",
    name: "Associate Mock Exam 1",
    level: "associate",
    questionIds: [8,36,28,6,29,3,15,104,2,22,25,9,31,24,5,1,49,17,42,4,39,34,35,59,63,58,32,60,54,66,10,18,26,51,7,48,43,13,21,44,38,33,37,40,11],
    passingRate: 0.75,
    totalQuestions: 45,
    note: "Fundamentals practice, based on an older exam outline",
  },
  {
    id: "associate-2",
    name: "Associate Mock Exam 2",
    level: "associate",
    questionIds: [3,7,34,125,95,21,60,10,71,72,77,32,91,35,104,105,100,53,36,5,37,67,2,64,126,78,15,109,94,127,38,49,54,101,46,99,111,66,113,87,129,103,45,20,9],
    passingRate: 0.75,
    totalQuestions: 45,
    note: "Fundamentals practice, based on an older exam outline",
  },
  {
    id: "associate-3",
    name: "Associate Mock Exam 3",
    level: "associate",
    questionIds: [36,16,108,30,12,22,63,39,4,37,35,47,21,46,58,34,18,38,60,31,55,14,24,57,66,65,42,54,1,98,40,23,75,29,8,28,56,99,69,10,97,80,48,70,71],
    passingRate: 0.75,
    totalQuestions: 45,
    note: "Fundamentals practice, based on an older exam outline",
  },
];

export const SECTION_EXAM_SIZE = 50;

// One practice exam per exam guide section. They are linked from the study guide, not the home page.
export const sectionTests: MockTest[] = studySections.map((s) => ({
  id: `section-${s.number}`,
  name: `Section ${s.number} Practice: ${s.title}`,
  level: "associate",
  questionIds: [], // drawn for each attempt, see lib/shuffle.ts
  passingRate: 0.75,
  totalQuestions: SECTION_EXAM_SIZE,
}));

export function sectionOfTest(testId: string): string | undefined {
  return sectionTests.some((t) => t.id === testId) ? testId.slice("section-".length) : undefined;
}

export function getTestById(id: string): MockTest | undefined {
  return [...mockTests, ...sectionTests].find(t => t.id === id);
}

export function getTestQuestions(test: MockTest, ids: number[] = test.questionIds) {
  return ids.map(id => questionsById[id]).filter(Boolean);
}
