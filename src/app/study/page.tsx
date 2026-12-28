import type { Metadata } from "next";
import Link from "next/link";
import Markdown from "../../components/Markdown";
import { studyOverview, studySections, studyVerify } from "../../data/study";

export const metadata: Metadata = { title: "Study Guide | Databricks Exam Prep" };

export default function StudyPage() {
  const byWeight = [...studySections].sort((a, b) => b.weight - a.weight);
  return (
    <main className="flex-1 max-w-4xl w-full mx-auto px-6 py-10">
      <h1 className="text-2xl font-bold text-gray-900 mb-2">Associate Study Guide</h1>
      <p className="text-gray-600 mb-6">Based on the exam guide updated August 6, 2026. Largest sections first.</p>

      <div className="flex flex-wrap gap-3 mb-8">
        <Link href="/study/cheat-sheets" className="px-5 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700">
          All cheat sheets
        </Link>
        <Link href="/exam/associate-aug-2026" className="px-5 py-2 bg-white text-gray-900 border border-gray-300 rounded-lg font-medium hover:bg-gray-50">
          Take the full mock exam (45 questions, all sections)
        </Link>
      </div>

      <div className="grid gap-4 md:grid-cols-2 mb-10">
        {byWeight.map((s) => (
          <Link
            key={s.number}
            href={`/study/${s.number}`}
            className="flex items-start justify-between gap-4 bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md p-5"
          >
            <span>
              <span className="block text-sm text-gray-500">Section {s.number}</span>
              <span className="block font-semibold text-gray-900">{s.title}</span>
            </span>
            <span className="text-lg font-bold text-blue-700">{s.weight}%</span>
          </Link>
        ))}
      </div>

      <section className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
        <h2 className="text-xl font-bold text-gray-900 mb-2">Exam at a glance</h2>
        <Markdown>{studyOverview}</Markdown>
      </section>
      <section className="bg-white rounded-xl border border-amber-300 p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-2">Still to verify</h2>
        <Markdown>{studyVerify}</Markdown>
      </section>
    </main>
  );
}
