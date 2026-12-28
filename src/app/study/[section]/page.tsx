import Link from "next/link";
import { notFound } from "next/navigation";
import Markdown from "../../../components/Markdown";
import { getStudySection, studySections } from "../../../data/study";
import { SECTION_EXAM_SIZE } from "../../../data/tests";

export const dynamicParams = false;

export function generateStaticParams() {
  return studySections.map((s) => ({ section: String(s.number) }));
}

export async function generateMetadata({ params }: { params: Promise<{ section: string }> }) {
  const s = getStudySection((await params).section);
  return { title: s ? `Section ${s.number}: ${s.title}` : "Study Guide" };
}

export default async function StudySectionPage({ params }: { params: Promise<{ section: string }> }) {
  const s = getStudySection((await params).section);
  if (!s) notFound();
  const next = getStudySection(String(s.number + 1));

  return (
    <main className="flex-1 max-w-4xl w-full mx-auto px-6 py-8">
      <Link href="/study" className="text-sm text-blue-600 hover:underline">← Study guide</Link>
      <h1 className="text-2xl font-bold text-gray-900 mt-2">{s.title}</h1>
      <p className="text-gray-600 mb-4">Section {s.number} · {s.weight}% of the exam</p>
      <Link
        href={`/exam/section-${s.number}`}
        className="inline-block px-5 py-2 mb-5 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700"
      >
        Take a {SECTION_EXAM_SIZE}-question exam on this section
      </Link>
      <nav className="flex gap-4 text-sm font-medium text-blue-600 mb-6">
        <a href="#notes" className="hover:underline">Notes</a>
        <a href="#cheat-sheet" className="hover:underline">Cheat sheet</a>
        <a href="#check" className="hover:underline">Check yourself</a>
      </nav>

      <section id="notes" className="scroll-mt-20 bg-white rounded-xl border border-gray-200 p-5 md:p-8 mb-6">
        <Markdown>{s.notes}</Markdown>
      </section>
      <section id="cheat-sheet" className="scroll-mt-20 bg-white rounded-xl border border-blue-200 p-5 md:p-8 mb-6">
        <h2 className="text-xl font-bold text-gray-900">Cheat sheet</h2>
        <Markdown>{s.cheatSheet}</Markdown>
      </section>
      <section id="check" className="scroll-mt-20 bg-white rounded-xl border border-gray-200 p-5 md:p-8 mb-8">
        <h2 className="text-xl font-bold text-gray-900 mb-3">Check yourself</h2>
        <div className="space-y-3">
          {s.quiz.map((q) => (
            <details key={q.question} className="rounded-lg border border-gray-200 px-4 py-3">
              <summary className="cursor-pointer font-medium text-gray-900">{q.question}</summary>
              <Markdown>{q.answer}</Markdown>
            </details>
          ))}
        </div>
      </section>
      <Link
        href={`/exam/section-${s.number}`}
        className="inline-block px-5 py-2 mb-8 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700"
      >
        Take a {SECTION_EXAM_SIZE}-question exam on this section
      </Link>
      {next && (
        <div>
        <Link href={`/study/${next.number}`} className="font-medium text-blue-600 hover:underline">
          Next: {next.title} →
        </Link>
        </div>
      )}
    </main>
  );
}
