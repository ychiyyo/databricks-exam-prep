import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import type { Result, WeakAreaReport } from "./weakAreas";

const M = 48; // page margin in points

const plain = (s: string) =>
  s.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/\*\*/g, "").replace(/`/g, "").replace(/\\([*_|#])/g, "$1")
    .replace(/[\u2018\u2019]/g, "'").replace(/[\u201C\u201D]/g, '"');

export function buildWeakAreasPdf(
  report: WeakAreaReport,
  info: { testName: string; date: Date; correct: number; total: number },
): jsPDF {
  const doc = new jsPDF({ unit: "pt", format: "letter" });
  const width = doc.internal.pageSize.getWidth() - M * 2;
  const bottom = doc.internal.pageSize.getHeight() - M;
  let y = M;

  const room = (h: number) => {
    if (y + h > bottom) {
      doc.addPage();
      y = M;
    }
  };
  const text = (s: string, o: { size?: number; bold?: boolean; indent?: number; gap?: number; color?: number; keep?: number } = {}) => {
    const { size = 11, bold = false, indent = 0, gap = 6, color = 30, keep = 0 } = o;
    const font = () => doc.setFont("helvetica", bold ? "bold" : "normal").setFontSize(size).setTextColor(color);
    font();
    const lines: string[] = doc.splitTextToSize(plain(s), width - indent);
    if (keep) room(lines.length * size * 1.35 + keep);
    for (const line of lines) {
      room(size * 1.35);
      font();
      doc.text(line, M + indent, y + size);
      y += size * 1.35;
    }
    y += gap;
  };
  const table = (head: string[], body: string[][]) => {
    room(60);
    autoTable(doc, {
      startY: y, margin: M, head: [head.map(plain)], body: body.map((r) => r.map(plain)), theme: "grid", rowPageBreak: "avoid",
      styles: { font: "helvetica", fontSize: 10, cellPadding: 5, textColor: 30, lineColor: 210, lineWidth: 0.5, overflow: "linebreak" },
      headStyles: { fillColor: [29, 78, 216], textColor: 255 },
    });
    y = (doc as unknown as { lastAutoTable: { finalY: number } }).lastAutoTable.finalY + 12;
  };
  const link = (label: string, url: string) => {
    room(16);
    doc.setFont("helvetica", "normal").setFontSize(10).setTextColor(29, 78, 216);
    doc.textWithLink(label, M, y + 10, { url });
    y += 16;
  };
  const code = (src: string) => {
    doc.setFont("courier", "normal").setFontSize(9);
    const lines = src.split("\n").flatMap((l) => doc.splitTextToSize(l || " ", width - 16) as string[]);
    const h = lines.length * 12 + 14;
    room(h);
    doc.setFillColor(243, 244, 246).rect(M, y, width, h, "F");
    doc.setTextColor(30);
    lines.forEach((l, i) => doc.text(l, M + 8, y + 17 + i * 12));
    y += h + 10;
  };
  const markdown = (md: string) => {
    const lines = md.split("\n");
    const cells = (l: string) => l.trim().replace(/^\||\|$/g, "").split("|").map((c) => c.trim());
    for (let i = 0; i < lines.length; i++) {
      const l = lines[i];
      if (!l.trim()) continue;
      if (l.startsWith("```")) {
        const block: string[] = [];
        while (++i < lines.length && !lines[i].startsWith("```")) block.push(lines[i]);
        code(block.join("\n"));
      } else if (l.startsWith("|")) {
        const rows: string[][] = [];
        while (i < lines.length && lines[i].startsWith("|")) rows.push(cells(lines[i++]));
        i--;
        table(rows[0], rows.slice(2));
      } else if (/^Sources?: /.test(l)) {
        for (const [, label, url] of l.matchAll(/\[([^\]]+)\]\(([^)]+)\)/g)) link(`Docs: ${label}`, url);
        y += 4;
      } else if (/^(-|\d+\.) /.test(l)) {
        const [, mark, rest] = l.match(/^(-|\d+\.) (.*)$/)!;
        room(16);
        doc.setFont("helvetica", "normal").setFontSize(11).setTextColor(30).text(mark === "-" ? "\u2022" : mark, M + 4, y + 11);
        text(rest, { indent: 20, gap: 4 });
      } else {
        text(l);
      }
    }
  };
  const missed = (r: Result) => {
    const option = (letter: string) => r.question.options.find((o) => o.letter === letter)?.text;
    text(r.question.text, { bold: true, gap: 3, keep: 50 });
    text(`Your answer: ${option(r.userAnswer) ?? "Not answered"}`, { indent: 12, gap: 2, color: 90 });
    text(`Correct answer: ${option(r.question.correctAnswer)}`, { indent: 12, gap: 2 });
    text(`Why: ${r.question.explanation}`, { indent: 12, gap: 4 });
    if (r.question.source) link("Read the official docs", r.question.source);
    y += 8;
  };

  text("Weak area study guide", { size: 20, bold: true, gap: 4 });
  text(`${info.testName}. ${info.date.toLocaleDateString("en-US", { dateStyle: "long" })}. Score: ${info.correct}/${info.total} (${Math.round((info.correct / info.total) * 100)}%).`, { gap: 14 });

  text("Score by exam section", { size: 14, bold: true, keep: 80 });
  table(["Section", "Exam weight", "Correct"], report.sections.map((s) => [
    `${s.section.number}. ${s.section.title}`, `${s.section.weight}%`, `${s.correct}/${s.total}`,
  ]));

  if (report.areas.length) {
    text("Study in this order", { size: 14, bold: true, keep: 80 });
    table(["", "Topic", "Missed"], report.areas.map((a, i) => [
      String(i + 1), `${a.objective} ${a.title}`, `${a.missed.length} of ${a.total}`,
    ]));
  }

  report.areas.forEach((a, i) => {
    y += 8;
    text(`${i + 1}. ${a.title} (${a.objective})`, { size: 15, bold: true, keep: 90 });
    text("Questions you missed", { size: 12, bold: true, keep: 60 });
    a.missed.forEach(missed);
    text("Notes", { size: 12, bold: true, keep: 60 });
    markdown(a.notes);
  });

  if (report.other.length) {
    y += 8;
    text("Missed questions outside the current exam guide", { size: 15, bold: true, gap: 4, keep: 90 });
    text("These cover general SQL or Delta topics. Study them last.");
    report.other.forEach(missed);
  }

  const sections = report.sections.filter((s) => report.areas.some((a) => a.section === s.section));
  if (sections.length) {
    y += 8;
    text("Cheat sheets for these sections", { size: 15, bold: true, keep: 110 });
    sections.forEach(({ section }) => {
      text(`${section.number}. ${section.title}`, { size: 12, bold: true, keep: 70 });
      markdown(section.cheatSheet);
    });
  }

  const pages = doc.getNumberOfPages();
  for (let p = 1; p <= pages; p++) {
    doc.setPage(p);
    doc.setFont("helvetica", "normal").setFontSize(9).setTextColor(110);
    doc.text(`Page ${p} of ${pages}`, M, doc.internal.pageSize.getHeight() - 24);
  }
  return doc;
}
