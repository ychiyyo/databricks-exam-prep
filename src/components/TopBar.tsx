"use client";

import Link from "next/link";
import HistoryMenu from "./HistoryMenu";

export default function TopBar() {
  return (
    <nav className="bg-white border-b border-gray-200 shadow-sm sticky top-0 z-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-2">
        <Link href="/" className="text-lg font-bold text-gray-900 hover:text-gray-700">
          Databricks Exam Prep
        </Link>
        <div className="flex items-center gap-3">
          <Link href="/study" className="px-3 py-2 text-sm font-medium text-gray-700 hover:text-gray-900">
            Study
          </Link>
          <HistoryMenu />
        </div>
      </div>
    </nav>
  );
}
