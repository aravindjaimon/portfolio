"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

// Copy button for code blocks
export function CopyButton({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="absolute top-3 right-3 p-2 bg-card rounded-xl hover:bg-highlight"
      aria-label={copied ? "Copied" : "Copy code"}
    >
      {copied ? <Check size={16} /> : <Copy size={16} />}
    </button>
  );
}
