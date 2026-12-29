"use client";

import { useEffect, useRef, useState } from "react";
import { colour, shapes, type ShapeName } from "@/lib/dots";

type State = "before" | "after";

interface DotFigureProps {
  shape: ShapeName;
  narrow?: ShapeName;
  /** Names for the two states. Adds the switch. */
  labels?: [before: string, after: string];
  className?: string;
  comparison?: string;
  caption?: string;
}

/** How long "before" stays on screen before the change plays by itself. */
const HOLD_MS = 900;

function DotSvg({
  name,
  state,
  className,
}: {
  name: ShapeName;
  state: State;
  className?: string;
}) {
  const shape = shapes[name];
  return (
    <svg
      viewBox={`0 0 ${shape.w} ${shape.h}`}
      className={className}
      data-shape={name}
      data-state={state}
      aria-hidden="true"
      focusable="false"
    >
      {shape.rings.map((d, i) => (
        <circle key={i} className="dot-ring" cx={d.x} cy={d.y} r={d.r - 0.3} />
      ))}
      {/* Hidden while the canvas is drawing the same dots */}
      <g className="dot-fill">
        {[...shape[state]]
          .reverse()
          .map((d, i) =>
            d.r ? (
              <circle key={i} cx={d.x} cy={d.y} r={d.r} fill={colour(d.hot)} />
            ) : null
          )}
      </g>
    </svg>
  );
}

export function DotFigure({
  shape,
  narrow,
  labels,
  caption,
  comparison = "Compare",
  className = "",
}: DotFigureProps) {
  const ref = useRef<HTMLElement>(null);
  const [state, setState] = useState<State>("after");
  const touched = useRef(false);
  const compare = Boolean(labels);

  // Start on "before" while the figure is still below the fold, then play the change once
  useEffect(() => {
    const el = ref.current;
    if (!compare || !el) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (touched.current) return observer.disconnect();
        if (entry.intersectionRatio >= 0.7) {
          observer.disconnect();
          timer = setTimeout(() => {
            if (!touched.current) setState("after");
          }, HOLD_MS);
        } else if (entry.boundingClientRect.top > innerHeight * 0.5) {
          setState("before");
        }
      },
      { threshold: [0, 0.7] }
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      clearTimeout(timer);
    };
  }, [compare]);

  const choose = (next: State) => {
    touched.current = true;
    setState(next);
  };

  return (
    <figure ref={ref} className={`dot-figure ${className}`}>
      <DotSvg
        name={shape}
        state={state}
        className={narrow ? "max-md:hidden" : undefined}
      />
      {narrow && <DotSvg name={narrow} state={state} className="md:hidden" />}
      {labels && (
        <div className="switch" role="group" aria-label={comparison}>
          {(["before", "after"] as const).map((s, i) => (
            <button
              key={s}
              type="button"
              aria-pressed={state === s}
              onClick={() => choose(s)}
            >
              {labels[i]}
            </button>
          ))}
        </div>
      )}
      {caption && <figcaption className="mt-4 text-base">{caption}</figcaption>}
    </figure>
  );
}
