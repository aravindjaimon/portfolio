"use client";

import { useState } from "react";
import { Link2, Check } from "lucide-react";

interface SocialShareProps {
  title: string;
  url: string;
  description?: string;
}

export function SocialShare({ title, url }: SocialShareProps) {
  const [copied, setCopied] = useState(false);

  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);

  const shareLinks = {
    twitter: `https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback for older browsers
      const textArea = document.createElement("textarea");
      textArea.value = url;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand("copy");
      document.body.removeChild(textArea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="flex items-center gap-2">
      <span className="text-muted-foreground text-base mr-2">Share:</span>

      <a
        href={shareLinks.twitter}
        target="_blank"
        rel="noopener noreferrer"
        className="p-2 bg-card rounded-xl text-muted-foreground hover:text-foreground hover:border-primary transition-colors"
        title="Share on Twitter/X"
        aria-label="Share on Twitter/X"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          width="18"
          height="18"
          fill="currentColor"
        >
          <path d="M3 3h5.7l5 6.7L19.4 3h2.1L14.7 11 22 21h-5.7l-5.4-7.3L4.6 21H2.5l7.4-8.6L3 3Zm3.1 1.6 11 14.8h1.8L7.9 4.6H6.1Z" />
        </svg>
      </a>

      <a
        href={shareLinks.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        className="p-2 bg-card rounded-xl text-muted-foreground hover:text-foreground hover:border-primary transition-colors"
        title="Share on LinkedIn"
        aria-label="Share on LinkedIn"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          width="18"
          height="18"
          fill="currentColor"
        >
          <circle cx="5" cy="5" r="2.2" />
          <path d="M3 9h4v12H3zM10 9h3.8v1.7C15 9 16.3 8.6 18 8.6c3 0 4 2.1 4 5.5V21h-4v-6.4c0-1.7-.5-2.6-1.9-2.6-1.5 0-2.1 1.1-2.1 2.6V21h-4Z" />
        </svg>
      </a>

      <button
        onClick={handleCopyLink}
        className="p-2 bg-card rounded-xl text-muted-foreground hover:text-foreground hover:border-primary transition-colors"
        title={copied ? "Copied!" : "Copy link"}
        aria-label="Copy link to clipboard"
      >
        {copied ? (
          <Check size={18} className="text-green-800" />
        ) : (
          <Link2 size={18} />
        )}
      </button>
    </div>
  );
}
