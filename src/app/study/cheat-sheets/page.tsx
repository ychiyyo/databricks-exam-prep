import type { Metadata } from "next";
import Link from "next/link";
import Markdown from "../../../components/Markdown";
import { studySections } from "../../../data/study";

export const metadata: Metadata = { title: "Cheat Sheets | Databricks Exam Prep" };

export default function CheatSheetsPage() {
  return (
    <main className="flex-1 max-w-4xl w-full mx-auto px-6 py-8">
      <Link href="/study" className="text-sm text-blue-600 hover:underline">← Study guide</Link>
      <h1 className="text-2xl font-bold text-gray-900 mt-2 mb-6">All cheat sheets</h1>
      {studySections.map((s) => (
        <section key={s.number} className="bg-white rounded-xl border border-gray-200 p-5 mb-6">
          <h2 className="text-lg font-bold text-gray-900">
            {s.number}. {s.title} <span className="font-medium text-gray-500">({s.weight}%)</span>
          </h2>
          <Markdown>{s.cheatSheet}</Markdown>
        </section>
      ))}
    </main>
  );
}
