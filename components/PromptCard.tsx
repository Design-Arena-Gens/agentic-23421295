"use client";

import { SlidePrompt } from "../lib/prompts";
import { useState } from "react";

export function PromptCard({ prompt }: { prompt: SlidePrompt }) {
  const [copied, setCopied] = useState(false);

  const copyOne = async () => {
    await navigator.clipboard.writeText(prompt.prompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  return (
    <div className="card h-full flex flex-col">
      <div className="card-body flex-1 flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <span className="badge">{prompt.title}</span>
          <button
            onClick={copyOne}
            className="btn btn-secondary"
            aria-label={`Copy ${prompt.title}`}
          >
            {copied ? "Copied" : "Copy"}
          </button>
        </div>
        <p className="text-sm text-gray-800 leading-6">{prompt.prompt}</p>
        <div className="mt-2 rounded-lg h-36 bg-gradient-to-br from-brand-100 to-brand-200 border border-brand-200/60" />
      </div>
    </div>
  );
}
