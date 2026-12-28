import Link from "next/link";
import { mockTests } from "../data/tests";

export default function Home() {
  return (
    <div className="flex-1">
      <div className="max-w-5xl mx-auto px-6 py-10">
        <p className="text-gray-600 mb-8">
          Practice mock exams for Data Engineer Associate &amp; Professional certifications
        </p>

        <Link
          href="/study"
          className="block bg-blue-600 text-white rounded-xl shadow-sm hover:bg-blue-700 transition-colors p-6 mb-8"
        >
          <span className="block text-lg font-semibold">Associate study guide and cheat sheets</span>
          <span className="block text-sm mt-1">All 7 sections of the guide updated August 6, 2026 →</span>
        </Link>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {mockTests.map((test) => (
            <Link
              key={test.id}
              href={`/exam/${test.id}`}
              className="block bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md hover:border-gray-300 transition-all p-6"
            >
              <div className="flex items-center gap-3 mb-4">
                <span
                  className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wide ${
                    test.level === "associate"
                      ? "bg-blue-100 text-blue-800"
                      : "bg-purple-100 text-purple-800"
                  }`}
                >
                  {test.level}
                </span>
              </div>
              <h2 className="text-lg font-semibold text-gray-900 mb-2">{test.name}</h2>
              {test.note && <p className="text-sm text-gray-700 mb-2">{test.note}</p>}
              <div className="space-y-1 text-sm text-gray-500">
                <p>{test.totalQuestions} questions</p>
                <p>Pass rate: {Math.round(test.passingRate * 100)}%</p>
                <p>
                  Need {Math.ceil(test.totalQuestions * test.passingRate)}/{test.totalQuestions} correct
                </p>
              </div>
              <div className="mt-4 text-sm font-medium text-blue-600">
                Start Exam →
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
