"use client";

import { useState } from "react";
import Link from "next/link";
import { analyzeResults, type Result } from "../lib/weakAreas";

export default function WeakAreas({ results, testName, date }: { results: Result[]; testName: string; date: Date }) {
  const [state, setState] = useState<"idle" | "busy" | "error">("idle");
  const report = analyzeResults(results);
  const correct = results.filter((r) => r.isCorrect).length;

  if (correct === results.length) {
    return (
      <section className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 mb-8 text-gray-800">
        No weak areas this time. You answered every question correctly.
      </section>
    );
  }

  async function download() {
    setState("busy");
    try {
      const { buildWeakAreasPdf } = await import("../lib/weakAreasPdf");
      const day = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
      await buildWeakAreasPdf(report, { testName, date, correct, total: results.length })
        .save(`databricks-weak-areas-${day}.pdf`, { returnPromise: true });
      setState("idle");
    } catch {
      setState("error");
    }
  }

  return (
    <section className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 mb-8">
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4">
        <div>
          <h2 className="text-lg font-semibold text-gray-900">Your weak areas</h2>
          <p className="text-sm text-gray-600">Most missed first. The PDF has the notes, your missed questions and cheat sheets.</p>
        </div>
        <button
          onClick={download}
          disabled={state === "busy"}
          className="flex-shrink-0 px-5 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 disabled:opacity-60"
        >
          {state === "busy" ? "Preparing PDF..." : "Download study guide"}
        </button>
      </div>
      {state === "error" && (
        <p role="alert" className="text-sm text-red-700 mb-3">The PDF could not be created. Check your connection and try again.</p>
      )}
      <ul className="divide-y divide-gray-100">
        {report.areas.map((a) => (
          <li key={a.objective} className="py-2 flex items-center justify-between gap-4 text-sm">
            <Link href={`/study/${a.section.number}`} className="text-blue-700 hover:underline">
              {a.objective} {a.title}
            </Link>
            <span className="flex-shrink-0 text-gray-700">missed {a.missed.length} of {a.total}</span>
          </li>
        ))}
        {report.other.length > 0 && (
          <li className="py-2 flex items-center justify-between gap-4 text-sm text-gray-700">
            <span>Outside the current exam guide</span>
            <span className="flex-shrink-0">missed {report.other.length}</span>
          </li>
        )}
      </ul>
    </section>
  );
}
