"use client";

import Link from "next/link";
import type { ReactNode } from "react";

export function HeadingLink({
  headingId,
  children,
  className,
  onNavigate,
}: {
  headingId: string;
  children: ReactNode;
  className: string;
  onNavigate?: () => void;
}) {
  return (
    <Link
      href={`#${encodeURIComponent(headingId)}`}
      className={className}
      onNavigate={() => {
        onNavigate?.();
        // Next 16.5 scrolls to fragments but leaves keyboard focus behind.
        document.getElementById(headingId)?.focus({ preventScroll: true });
      }}
    >
      {children}
    </Link>
  );
}
