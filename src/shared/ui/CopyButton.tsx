"use client";

import { useState } from "react";

const STYLES = {
  outline: "rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50",
  link: "text-xs text-slate-500 hover:text-slate-800",
};

type Props = { text: string; label?: string; variant?: keyof typeof STYLES };

export function CopyButton({ text, label = "Copy", variant = "outline" }: Props) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <button type="button" onClick={copy} className={STYLES[variant]}>
      {copied ? "Copied ✓" : label}
    </button>
  );
}
