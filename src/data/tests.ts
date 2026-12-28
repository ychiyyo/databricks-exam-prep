import { questionsById } from "./questions";
import { aug2026Order } from "./questions-aug-2026";

export type MockTest = {
  id: string;
  name: string;
  level: "associate" | "professional";
  questionIds: number[];
  passingRate: number;
  totalQuestions: number;
  note?: string;
};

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
  {
    id: "professional-1",
    name: "Professional Mock Exam 1",
    level: "professional",
    questionIds: [145,196,187,146,162,137,139,141,154,147,176,153,155,170,174,133,142,182,185,253,132,252,223,254,143,208,193,198,192,164,157,138,209,184,215,197,235,222,234,159,242,150,256,199,160,216,158,255,136,152,243,175,241,202,191,131,217,171,204,148],
    passingRate: 0.80,
    totalQuestions: 60,
  },
  {
    id: "professional-2",
    name: "Professional Mock Exam 2",
    level: "professional",
    questionIds: [152,211,176,165,161,182,260,185,159,254,258,164,163,215,243,178,259,248,180,223,188,197,191,131,132,196,193,222,198,175,226,246,253,227,142,255,231,187,205,167,239,224,179,244,247,209,229,225,230,184,221,249,174,144,160,235,150,158,156,220],
    passingRate: 0.80,
    totalQuestions: 60,
  },
];

export function getTestById(id: string): MockTest | undefined {
  return mockTests.find(t => t.id === id);
}

export function getTestQuestions(test: MockTest) {
  return test.questionIds.map(id => questionsById[id]).filter(Boolean);
}
