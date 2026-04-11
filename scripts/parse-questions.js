const fs = require('fs');
const path = require('path');

const raw = fs.readFileSync('/tmp/qa_bank_text.txt', 'utf-8');
const lines = raw.split('\n');

// Domain full names for associate (Part A) and professional (Part B)
const associateDomains = {
  '1': 'Databricks Intelligence Platform',
  '2': 'Development & Ingestion',
  '3': 'Data Processing & Transformations',
  '4': 'Productionizing Pipelines',
  '5': 'Data Governance & Quality',
};
const professionalDomains = {
  '1': 'Data Processing',
  '2': 'Databricks Tooling',
  '3': 'Data Modeling',
  '4': 'Security & Governance',
  '5': 'Monitoring & Logging',
  '6': 'Testing & Deployment',
};

// Parse answer key first (lines after "ANSWER KEY")
const answerKeyStart = lines.findIndex(l => l.trim() === 'ANSWER KEY');
const answers = {};
let i = answerKeyStart + 1;
while (i < lines.length) {
  const line = lines[i].trim();
  const qMatch = line.match(/^Q(\d+)$/);
  if (qMatch) {
    const qNum = parseInt(qMatch[1]);
    const answerLetter = lines[i + 1]?.trim();
    const explanation = lines[i + 2]?.trim() || '';
    answers[qNum] = { answer: answerLetter, explanation };
    i += 3;
  } else {
    i++;
  }
}

// Parse questions
const questions = [];
let currentDomain = '';
let currentLevel = 'associate';
let qi = 0;

while (qi < lines.length) {
  const line = lines[qi].trim();

  if (line === 'ANSWER KEY') break;

  // Track level
  if (line.startsWith('PART B:')) {
    currentLevel = 'professional';
    qi++;
    continue;
  }

  // Track domain headers
  const domainHeader = line.match(/^Domain (\d+): (.+)$/);
  if (domainHeader) {
    currentDomain = `Domain ${domainHeader[1]}: ${domainHeader[2]}`;
    qi++;
    continue;
  }

  // Match question line
  const qMatch = line.match(/^Q(\d+)\.\s+(.+)$/);
  if (qMatch) {
    const qNum = parseInt(qMatch[1]);
    const qText = qMatch[2];

    // Next line should be "Domain X" tag
    qi++;
    const domainTag = lines[qi]?.trim();
    const domainNum = domainTag?.match(/^Domain (\d+)$/);
    if (domainNum) {
      const dNum = domainNum[1];
      if (currentLevel === 'associate' && associateDomains[dNum]) {
        currentDomain = `Domain ${dNum}: ${associateDomains[dNum]}`;
      } else if (currentLevel === 'professional' && professionalDomains[dNum]) {
        currentDomain = `Domain ${dNum}: ${professionalDomains[dNum]}`;
      }
    }

    // Parse options
    qi++;
    const options = [];
    while (qi < lines.length) {
      const optLine = lines[qi]?.trim();
      const optMatch = optLine?.match(/^([A-E])\)\s+(.+)$/);
      if (optMatch) {
        options.push({ letter: optMatch[1], text: optMatch[2] });
        qi++;
      } else {
        break;
      }
    }

    const answerData = answers[qNum] || { answer: 'A', explanation: 'No explanation available.' };

    questions.push({
      id: qNum,
      text: qText,
      domain: currentDomain,
      level: currentLevel,
      options,
      correctAnswer: answerData.answer,
      explanation: answerData.explanation,
    });
  } else {
    qi++;
  }
}

console.log(`Parsed ${questions.length} questions`);
console.log(`Associate: ${questions.filter(q => q.level === 'associate').length}`);
console.log(`Professional: ${questions.filter(q => q.level === 'professional').length}`);

// Verify all have answers
const missing = questions.filter(q => !answers[q.id]);
if (missing.length > 0) {
  console.log(`WARNING: ${missing.length} questions missing answers: ${missing.map(q => q.id).join(', ')}`);
}

// Check option counts
const wrongOpts = questions.filter(q =>
  (q.level === 'associate' && q.options.length !== 4) ||
  (q.level === 'professional' && q.options.length !== 5)
);
if (wrongOpts.length > 0) {
  console.log(`WARNING: ${wrongOpts.length} questions with unexpected option count:`);
  wrongOpts.forEach(q => console.log(`  Q${q.id} (${q.level}): ${q.options.length} options`));
}

// Generate tests - each test has exactly questionsPerTest questions
// Questions may overlap between tests to fill the count
function generateTests(qs, testsCount, questionsPerTest) {
  const allIds = qs.map(q => q.id);

  // Shuffle differently for each test
  return Array.from({ length: testsCount }, (_, testIdx) => {
    // Create a unique shuffle per test using a simple offset + shuffle
    const shuffled = [...allIds].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, questionsPerTest);
  });
}

// Set seed for reproducibility
const associateQs = questions.filter(q => q.level === 'associate');
const professionalQs = questions.filter(q => q.level === 'professional');

const associateTests = generateTests(associateQs, 3, 45);
const professionalTests = generateTests(professionalQs, 2, 60);

// Write questions.ts
const questionsTs = `export type Question = {
  id: number;
  text: string;
  domain: string;
  level: "associate" | "professional";
  options: { letter: string; text: string }[];
  correctAnswer: string;
  explanation: string;
};

export const questions: Question[] = ${JSON.stringify(questions, null, 2)};

export const questionsById: Record<number, Question> = Object.fromEntries(
  questions.map(q => [q.id, q])
);
`;

const outDir = path.join(__dirname, '..', 'src', 'data');
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'questions.ts'), questionsTs);

// Write tests.ts
const testsTs = `import { questionsById } from "./questions";

export type MockTest = {
  id: string;
  name: string;
  level: "associate" | "professional";
  questionIds: number[];
  passingRate: number;
  totalQuestions: number;
};

export const mockTests: MockTest[] = [
  {
    id: "associate-1",
    name: "Associate Mock Exam 1",
    level: "associate",
    questionIds: ${JSON.stringify(associateTests[0])},
    passingRate: 0.75,
    totalQuestions: ${associateTests[0].length},
  },
  {
    id: "associate-2",
    name: "Associate Mock Exam 2",
    level: "associate",
    questionIds: ${JSON.stringify(associateTests[1])},
    passingRate: 0.75,
    totalQuestions: ${associateTests[1].length},
  },
  {
    id: "associate-3",
    name: "Associate Mock Exam 3",
    level: "associate",
    questionIds: ${JSON.stringify(associateTests[2])},
    passingRate: 0.75,
    totalQuestions: ${associateTests[2].length},
  },
  {
    id: "professional-1",
    name: "Professional Mock Exam 1",
    level: "professional",
    questionIds: ${JSON.stringify(professionalTests[0])},
    passingRate: 0.80,
    totalQuestions: ${professionalTests[0].length},
  },
  {
    id: "professional-2",
    name: "Professional Mock Exam 2",
    level: "professional",
    questionIds: ${JSON.stringify(professionalTests[1])},
    passingRate: 0.80,
    totalQuestions: ${professionalTests[1].length},
  },
];

export function getTestById(id: string): MockTest | undefined {
  return mockTests.find(t => t.id === id);
}

export function getTestQuestions(test: MockTest) {
  return test.questionIds.map(id => questionsById[id]).filter(Boolean);
}
`;

fs.writeFileSync(path.join(outDir, 'tests.ts'), testsTs);

console.log('\nGenerated test allocations:');
associateTests.forEach((t, i) => console.log(`  Associate ${i + 1}: ${t.length} questions`));
professionalTests.forEach((t, i) => console.log(`  Professional ${i + 1}: ${t.length} questions`));
console.log('\nFiles written to src/data/');
