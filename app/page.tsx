"use client";

import { slidePrompts } from "../lib/prompts";
import { PromptCard } from "../components/PromptCard";
import { useMemo, useState } from "react";

export default function Page() {
  const [copied, setCopied] = useState<"all" | "json" | null>(null);
  const [showSlideshow, setShowSlideshow] = useState(false);
  const [index, setIndex] = useState(0);

  const allText = useMemo(() => slidePrompts.map(p => `${p.title}: ${p.prompt}`).join("\n\n"), []);
  const allJson = useMemo(() => JSON.stringify(slidePrompts, null, 2), []);

  const copy = async (kind: "all" | "json") => {
    await navigator.clipboard.writeText(kind === "all" ? allText : allJson);
    setCopied(kind);
    setTimeout(() => setCopied(null), 1200);
  };

  const downloadTxt = () => {
    const blob = new Blob([allText], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "dandruff-prompts.txt";
    a.click();
    URL.revokeObjectURL(url);
  };

  const next = () => setIndex((i) => (i + 1) % slidePrompts.length);
  const prev = () => setIndex((i) => (i - 1 + slidePrompts.length) % slidePrompts.length);

  return (
    <main className="container py-10">
      <header className="mb-8">
        <h1 className="text-2xl md:text-3xl font-semibold tracking-tight">
          ??????? ??????/??? ???? ???????????
        </h1>
        <p className="text-gray-600 mt-1">???? ?? ??????? ????? ?? ???? ???????? ????</p>
        <div className="mt-4 flex flex-wrap gap-3">
          <button onClick={() => copy("all")} className="btn btn-primary">
            {copied === "all" ? "Copied" : "Copy all (text)"}
          </button>
          <button onClick={() => copy("json")} className="btn btn-secondary">
            {copied === "json" ? "Copied" : "Copy JSON"}
          </button>
          <button onClick={downloadTxt} className="btn btn-secondary">
            Download .txt
          </button>
          <button onClick={() => setShowSlideshow(true)} className="btn btn-secondary">
            Slideshow preview
          </button>
        </div>
      </header>

      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {slidePrompts.map((p) => (
          <PromptCard key={p.id} prompt={p} />
        ))}
      </section>

      {showSlideshow && (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4">
          <div className="w-full max-w-3xl bg-white rounded-xl overflow-hidden shadow-xl">
            <div className="flex items-center justify-between px-4 py-3 border-b">
              <div className="text-sm text-gray-600">{slidePrompts[index].title}</div>
              <button className="btn btn-secondary" onClick={() => setShowSlideshow(false)}>Close</button>
            </div>
            <div className="p-4">
              <div className="aspect-video w-full rounded-lg bg-gradient-to-br from-gray-100 to-gray-200 border" />
              <p className="mt-4 text-gray-800 text-sm leading-6">{slidePrompts[index].prompt}</p>
              <div className="mt-4 flex items-center justify-between">
                <button className="btn btn-secondary" onClick={prev}>Previous</button>
                <div className="text-xs text-gray-500">{index + 1} / {slidePrompts.length}</div>
                <button className="btn btn-primary" onClick={next}>Next</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
