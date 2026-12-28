import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export default function Markdown({ children }: { children: string }) {
  return (
    <div className="text-gray-800 leading-relaxed">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h3: (p) => <h3 className="text-lg font-semibold text-gray-900 mt-8 mb-3 first:mt-0">{p.children}</h3>,
          p: (p) => <p className="my-3">{p.children}</p>,
          ul: (p) => <ul className="list-disc pl-5 my-3 space-y-2">{p.children}</ul>,
          ol: (p) => <ol className="list-decimal pl-5 my-3 space-y-2">{p.children}</ol>,
          a: (p) => (
            <a href={p.href} target="_blank" rel="noopener noreferrer" className="text-blue-600 underline">
              {p.children}
            </a>
          ),
          pre: (p) => (
            <pre className="my-4 p-4 rounded-lg bg-gray-900 text-gray-100 text-sm overflow-x-auto [&_code]:bg-transparent [&_code]:p-0 [&_code]:text-inherit">
              {p.children}
            </pre>
          ),
          code: (p) => <code className="font-mono text-[0.9em] bg-gray-100 text-gray-900 rounded px-1 py-0.5">{p.children}</code>,
          table: (p) => (
            <div className="my-4 overflow-x-auto rounded-lg border border-gray-200">
              <table className="w-full text-sm text-left">{p.children}</table>
            </div>
          ),
          thead: (p) => <thead className="bg-gray-50 text-gray-900">{p.children}</thead>,
          th: (p) => <th className="px-3 py-2 font-semibold align-top">{p.children}</th>,
          td: (p) => <td className="px-3 py-2 align-top border-t border-gray-100">{p.children}</td>,
        }}
      >
        {children}
      </ReactMarkdown>
    </div>
  );
}
