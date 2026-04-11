"use client";

import Link from "next/link";
import HistoryMenu from "./HistoryMenu";

export default function TopBar() {
  return (
    <nav className="bg-white border-b border-gray-200 shadow-sm sticky top-0 z-20">
      <div className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between">
        <Link href="/" className="text-lg font-bold text-gray-900 hover:text-gray-700">
          Databricks Exam Prep
        </Link>
        <HistoryMenu />
      </div>
    </nav>
  );
}
