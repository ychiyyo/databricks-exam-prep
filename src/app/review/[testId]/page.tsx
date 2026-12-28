"use client";

import { useEffect, useState, use } from "react";
import Link from "next/link";
import WeakAreas from "../../../components/WeakAreas";
import { getAttempt } from "../../../lib/history";
import { getTestById, getTestQuestions } from "../../../data/tests";

export default function ReviewPage({
  params,
  searchParams,
}: {
  params: Promise<{ testId: string }>;
  searchParams: Promise<{ attemptId?: string }>;
}) {
  const { testId } = use(params);
  const { attemptId } = use(searchParams);
  const test = getTestById(testId);
  const [drawnIds, setDrawnIds] = useState<number[] | undefined>();
  const questions = test ? getTestQuestions(test, drawnIds) : [];

  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [date, setDate] = useState(() => new Date());
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const attempt = attemptId ? getAttempt(attemptId) : undefined;
    if (attempt) {
      // Older attempts did not save answers, so there is nothing to review for them.
      setAnswers(attempt.answers ?? {});
      setDrawnIds(attempt.questionIds);
      setDate(new Date(attempt.date));
      setLoaded(true);
      return;
    }
    const saved = sessionStorage.getItem(`exam-${testId}-answers`);
    if (saved) {
      try {
        setAnswers(JSON.parse(saved));
      } catch {}
    }
    setLoaded(true);
  }, [testId, attemptId]);

  if (!test || !loaded) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-500">Loading...</p>
      </div>
    );
  }

  if (questions.length === 0 || Object.keys(answers).length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <p className="text-gray-500">No saved answers for this attempt. Take the exam again to see results.</p>
        <Link href="/" className="text-blue-600 hover:underline">
          Back to Home
        </Link>
      </div>
    );
  }

  const totalQuestions = questions.length;
  let correctCount = 0;
  const results = questions.map((q) => {
    const userAnswer = answers[q.id] || "";
    const isCorrect = userAnswer === q.correctAnswer;
    if (isCorrect) correctCount++;
    return { question: q, userAnswer, isCorrect };
  });

  const score = correctCount / totalQuestions;
  const passed = score >= test.passingRate;
  const passingScore = Math.ceil(totalQuestions * test.passingRate);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-6 pt-6 pb-2">
        <Link href="/" className="text-sm text-blue-600 hover:underline mb-2 inline-block">
          ← Back to All Exams
        </Link>
        <h1 className="text-2xl font-bold text-gray-900">{test.name} — Results</h1>
      </div>

      {/* Score Banner */}
      <div className={`${passed ? "bg-green-600" : "bg-red-600"} text-white`}>
        <div className="max-w-4xl mx-auto px-6 py-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <p className="text-3xl font-bold">
                {Math.round(score * 100)}%
              </p>
              <p className="text-lg opacity-90">
                {correctCount} / {totalQuestions} correct
              </p>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold">
                {passed ? "PASSED" : "FAILED"}
              </p>
              <p className="text-sm opacity-90">
                Passing: {Math.round(test.passingRate * 100)}% ({passingScore}/{totalQuestions})
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Question Review */}
      <main className="max-w-4xl mx-auto px-6 py-8">
        <WeakAreas results={results} testName={test.name} date={date} />

        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-gray-900">Question Review</h2>
          <div className="flex gap-4 text-sm text-gray-500">
            <span className="flex items-center gap-1">
              <span className="w-3 h-3 rounded-full bg-green-500 inline-block" />
              {correctCount} correct
            </span>
            <span className="flex items-center gap-1">
              <span className="w-3 h-3 rounded-full bg-red-500 inline-block" />
              {totalQuestions - correctCount} incorrect
            </span>
          </div>
        </div>

        <div className="space-y-4">
          {results.map(({ question, userAnswer, isCorrect }, idx) => (
            <div
              key={question.id}
              className={`bg-white rounded-xl border shadow-sm p-6 ${
                isCorrect ? "border-green-200" : "border-red-200"
              }`}
            >
              <div className="flex items-start gap-3 mb-3">
                <span
                  className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                    isCorrect
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-700"
                  }`}
                >
                  {isCorrect ? "✓" : "✗"}
                </span>
                <div className="flex-1">
                  <p className="text-sm text-gray-400 mb-1">
                    Question {idx + 1} · {question.domain}
                  </p>
                  <p className="font-medium text-gray-900 leading-relaxed">
                    {question.text}
                  </p>
                </div>
              </div>

              <div className="ml-11 space-y-2 mt-4">
                {question.options.map((opt) => {
                  const isUserChoice = opt.letter === userAnswer;
                  const isCorrectAnswer = opt.letter === question.correctAnswer;
                  let style = "bg-gray-50 text-gray-600 border-gray-200";
                  if (isCorrectAnswer) {
                    style = "bg-green-50 text-green-800 border-green-300";
                  } else if (isUserChoice && !isCorrect) {
                    style = "bg-red-50 text-red-800 border-red-300 line-through";
                  }
                  return (
                    <div
                      key={opt.letter}
                      className={`px-4 py-2 rounded-lg border text-sm ${style}`}
                    >
                      <span className="font-medium">{opt.letter})</span> {opt.text}
                      {isCorrectAnswer && (
                        <span className="ml-2 text-green-600 font-medium">← Correct</span>
                      )}
                      {isUserChoice && !isCorrect && (
                        <span className="ml-2 text-red-600 font-medium">← Your answer</span>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Explanation */}
              <div className="ml-11 mt-4 p-4 bg-blue-50 rounded-lg border border-blue-100">
                <p className="text-sm text-blue-800">
                  <span className="font-semibold">Explanation:</span> {question.explanation}
                </p>
                {question.source && (
                  <a
                    href={question.source}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block mt-2 text-sm font-medium text-blue-700 underline"
                  >
                    Read the official docs
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/"
            className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
          >
            Back to All Exams
          </Link>
        </div>
      </main>
    </div>
  );
}
