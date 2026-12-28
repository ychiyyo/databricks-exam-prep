"use client";

import { useEffect, useState, use } from "react";
import { useRouter } from "next/navigation";
import { SHUFFLED_ID, getTestById, getTestQuestions } from "../../../data/tests";
import { clearShuffledIds, currentShuffledIds, drawShuffledIds } from "../../../lib/shuffle";
import type { Question } from "../../../data/questions";
import { saveAttempt } from "../../../lib/history";

export default function ExamPage({ params }: { params: Promise<{ testId: string }> }) {
  const { testId } = use(params);
  const router = useRouter();
  const test = getTestById(testId);
  const isShuffled = testId === SHUFFLED_ID;
  const [shuffledIds, setShuffledIds] = useState<number[]>([]);
  const questions = test ? getTestQuestions(test, isShuffled ? shuffledIds : undefined) : [];

  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showConfirm, setShowConfirm] = useState(false);

  // Load saved answers from sessionStorage
  useEffect(() => {
    if (isShuffled) setShuffledIds(currentShuffledIds());
    const saved = sessionStorage.getItem(`exam-${testId}`);
    if (saved) {
      try {
        setAnswers(JSON.parse(saved));
      } catch {}
    }
  }, [testId, isShuffled]);

  // Save answers to sessionStorage
  useEffect(() => {
    if (Object.keys(answers).length > 0) {
      sessionStorage.setItem(`exam-${testId}`, JSON.stringify(answers));
    }
  }, [answers, testId]);

  if (!test || questions.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-500">{test ? "Loading..." : "Test not found."}</p>
      </div>
    );
  }

  const currentQuestion = questions[currentIndex];
  const answeredCount = Object.keys(answers).length;
  const totalQuestions = questions.length;

  function selectAnswer(questionId: number, letter: string) {
    setAnswers((prev) => ({ ...prev, [questionId]: letter }));
  }

  function reshuffle() {
    if (answeredCount > 0 && !window.confirm("Draw new questions? Your current answers will be cleared.")) return;
    sessionStorage.removeItem(`exam-${testId}`);
    setAnswers({});
    setCurrentIndex(0);
    setShuffledIds(drawShuffledIds());
  }

  function handleSubmit() {
    // Calculate score and save to history
    let correct = 0;
    questions.forEach((q) => {
      if (answers[q.id] === q.correctAnswer) correct++;
    });
    const score = correct / totalQuestions;
    const attemptId = `${testId}-${Date.now()}`;

    saveAttempt({
      id: attemptId,
      testId: test!.id,
      testName: test!.name,
      level: test!.level,
      score,
      correctCount: correct,
      totalQuestions,
      passed: score >= test!.passingRate,
      date: new Date().toISOString(),
      answers,
      ...(isShuffled ? { questionIds: shuffledIds } : {}),
    });

    sessionStorage.setItem(`exam-${testId}-answers`, JSON.stringify(answers));
    sessionStorage.removeItem(`exam-${testId}`);
    if (isShuffled) clearShuffledIds();
    router.push(`/review/${testId}?attemptId=${attemptId}`);
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Exam Sub-Header */}
      <div className="bg-gray-100 border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between">
          <div>
            <h1 className="text-base font-semibold text-gray-900">{test.name}</h1>
            <p className="text-sm text-gray-500">
              {answeredCount}/{totalQuestions} answered
            </p>
          </div>
          <div className="flex flex-wrap justify-end gap-2">
            {isShuffled && (
              <button
                onClick={reshuffle}
                className="bg-white text-gray-900 border border-gray-300 px-4 py-2 rounded-lg font-medium hover:bg-gray-50 transition-colors"
              >
                Reshuffle
              </button>
            )}
            <button
              onClick={() => setShowConfirm(true)}
              className="bg-blue-600 text-white px-5 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors"
            >
              Submit Exam
            </button>
          </div>
        </div>
      </div>

      <div className="flex-1 flex max-w-6xl mx-auto w-full">
        {/* Question Navigation Sidebar */}
        <aside className="w-64 bg-white border-r border-gray-200 p-4 overflow-y-auto hidden md:block">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">
            Questions
          </p>
          <div className="grid grid-cols-5 gap-2">
            {questions.map((q, idx) => (
              <button
                key={q.id}
                onClick={() => setCurrentIndex(idx)}
                className={`w-10 h-10 rounded-lg text-sm font-medium transition-colors ${
                  idx === currentIndex
                    ? "bg-blue-600 text-white"
                    : answers[q.id]
                    ? "bg-green-100 text-green-800 border border-green-300"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                {idx + 1}
              </button>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t border-gray-200 text-xs text-gray-500 space-y-1">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded bg-green-100 border border-green-300 inline-block" />
              Answered
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded bg-gray-100 inline-block" />
              Unanswered
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded bg-blue-600 inline-block" />
              Current
            </div>
          </div>
        </aside>

        {/* Question Area */}
        <main className="flex-1 min-w-0 p-4 md:p-10">
          <div className="max-w-3xl">
            {/* Mobile question selector */}
            <div className="md:hidden mb-4 flex items-center justify-between">
              <span className="text-sm text-gray-500">
                Question {currentIndex + 1} of {totalQuestions}
              </span>
              <select
                value={currentIndex}
                onChange={(e) => setCurrentIndex(Number(e.target.value))}
                className="text-sm border border-gray-300 rounded-lg px-2 py-1"
              >
                {questions.map((_, idx) => (
                  <option key={idx} value={idx}>
                    Q{idx + 1} {answers[questions[idx].id] ? "✓" : ""}
                  </option>
                ))}
              </select>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 md:p-8">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-sm font-medium text-gray-400">
                  Question {currentIndex + 1}
                </span>
                <span className="text-xs px-2 py-0.5 rounded-full bg-gray-100 text-gray-500">
                  {currentQuestion.domain}
                </span>
              </div>

              <h2 className="text-lg font-medium text-gray-900 mb-6 leading-relaxed [overflow-wrap:anywhere]">
                {currentQuestion.text}
              </h2>

              <div className="space-y-3">
                {currentQuestion.options.map((opt) => (
                  <label
                    key={opt.letter}
                    className={`flex items-start gap-3 p-4 rounded-lg border cursor-pointer transition-colors ${
                      answers[currentQuestion.id] === opt.letter
                        ? "border-blue-500 bg-blue-50"
                        : "border-gray-200 hover:bg-gray-50"
                    }`}
                  >
                    <input
                      type="radio"
                      name={`q-${currentQuestion.id}`}
                      value={opt.letter}
                      checked={answers[currentQuestion.id] === opt.letter}
                      onChange={() => selectAnswer(currentQuestion.id, opt.letter)}
                      className="mt-0.5 w-4 h-4 text-blue-600"
                    />
                    <span className="min-w-0 text-gray-800 [overflow-wrap:anywhere]">
                      <span className="font-medium">{opt.letter})</span> {opt.text}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-between mt-6">
              <button
                onClick={() => setCurrentIndex(Math.max(0, currentIndex - 1))}
                disabled={currentIndex === 0}
                className="px-4 py-2 text-sm font-medium text-gray-600 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Previous
              </button>
              <span className="text-sm text-gray-400">
                {currentIndex + 1} / {totalQuestions}
              </span>
              <button
                onClick={() => setCurrentIndex(Math.min(totalQuestions - 1, currentIndex + 1))}
                disabled={currentIndex === totalQuestions - 1}
                className="px-4 py-2 text-sm font-medium text-gray-600 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Next
              </button>
            </div>
          </div>
        </main>
      </div>

      {/* Submit Confirmation Modal */}
      {showConfirm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Submit Exam?</h3>
            <p className="text-gray-600 mb-1">
              You have answered <strong>{answeredCount}</strong> out of{" "}
              <strong>{totalQuestions}</strong> questions.
            </p>
            {answeredCount < totalQuestions && (
              <p className="text-amber-600 text-sm mb-4">
                {totalQuestions - answeredCount} questions are unanswered and will be marked incorrect.
              </p>
            )}
            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setShowConfirm(false)}
                className="flex-1 px-4 py-2 text-sm font-medium text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200"
              >
                Continue Exam
              </button>
              <button
                onClick={handleSubmit}
                className="flex-1 px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700"
              >
                Submit
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
