"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";

// Keep state on the originating history entry, so a new visit starts fresh.
export default function WorkDisclosure({
  name,
  className,
  children,
}: {
  name: "projects" | "skills";
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDetailsElement>(null);
  const key = "portfolio-" + name;

  useLayoutEffect(() => {
    const details = ref.current!;
    const saved = history.state?.[key];
    if (!saved?.open) return;

    details.open = true;
    const link = saved.link && document.getElementById(saved.link);
    if (link && details.contains(link)) {
      link.focus({ preventScroll: true });
      // Allow the browser to restore its saved scroll offset first.
      requestAnimationFrame(() => {
        if (document.activeElement === link)
          link.scrollIntoView({ block: "nearest", behavior: "instant" });
      });
    }
  }, [key]);

  function remember(link?: string) {
    const details = ref.current;
    if (!details?.isConnected || location.pathname !== "/") return;
    // Restoring .open also fires toggle. Retain the origin for another Back.
    if (!link && history.state?.[key]?.open === details.open) return;
    history.replaceState(
      { ...history.state, [key]: { open: details.open, link } },
      ""
    );
  }

  return (
    <details
      ref={ref}
      className={className}
      onToggle={() => remember()}
      onClickCapture={(event) => {
        if (
          event.metaKey ||
          event.ctrlKey ||
          event.altKey ||
          event.shiftKey ||
          event.button !== 0
        )
          return;
        const link = (event.target as Element).closest("a[id]");
        if (link) remember(link.id);
      }}
    >
      {children}
    </details>
  );
}
