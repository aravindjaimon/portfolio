"use client";

import { useEffect, useRef } from "react";
import type { Experience } from "@/lib/data";

const route =
  "M26 236 C89 229 53 203 122 196 S188 172 158 165 S139 138 214 134 S303 114 273 104 S282 81 319 73 Q350 66 367 44";

function Trail() {
  return (
    <svg viewBox="0 0 420 260" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="slope" x2="0" y2="1">
          <stop stopColor="#bdd1ff" />
          <stop offset="1" stopColor="white" />
        </linearGradient>
      </defs>
      <circle cx="108" cy="101" r="48" fill="#edf3ff" />
      <path
        d="M0 171 65 120 87 132 155 76 214 125 255 95 356 158 420 108V250H0Z"
        fill="#e4edff"
      />
      <path
        d="M0 201 101 150 136 158 236 85 277 108 367 44 420 85V260H0Z"
        fill="url(#slope)"
      />
      <path
        d="m236 85-13 32 18-11 11 10-2-23ZM367 44l-56 40 27-6 9 10 11-18 15 7Z"
        fill="white"
        opacity=".86"
      />
      <g stroke="#90aef5" strokeWidth=".8" opacity=".6">
        {Array.from({ length: 13 }, (_, i) => (
          <path
            key={i}
            d={`M0 ${213 + i * 4} Q72 ${161 + i * 7} 124 ${171 + i * 6} T258 ${139 + i * 8} T420 ${101 + i * 12}`}
          />
        ))}
      </g>
      <path
        d="M367 45V8"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path d="M367 8q7-4 15 0t16 0v17q-8 4-16 0t-15 0Z" fill="currentColor" />
      <path
        d="M49 58q8-2 13 5 3-8 11-9M81 35q7-1 10 4 3-6 9-6"
        stroke="#546999"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d={route}
        stroke="#6884c5"
        strokeWidth="2"
        strokeDasharray="3 6"
        strokeLinecap="round"
      />
      <path
        className="trail-line"
        d={route}
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
        pathLength="1"
        strokeDasharray="1"
      />
      <g className="trail-marker" transform="translate(367 44)">
        <circle r="14" fill="currentColor" opacity=".16" />
        <circle r="8" fill="currentColor" stroke="white" strokeWidth="3" />
      </g>
    </svg>
  );
}

export default function Journey({ jobs }: { jobs: Experience[] }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = ref.current!;
    const path = section.querySelector<SVGPathElement>(".trail-line")!;
    const marker = section.querySelector<SVGGElement>(".trail-marker")!;
    const rows = Array.from(section.querySelectorAll("li"));
    const motion = matchMedia("(prefers-reduced-motion: no-preference)");
    const length = path.getTotalLength();
    let frame = 0;
    let active = -1;

    // Interpolate between actual row centres so wrapped text stays in sync.
    function draw() {
      frame = 0;
      const focus = innerHeight * (innerWidth <= 760 ? 0.59 : 0.5);
      const centres = rows.map((row) => {
        const box = row.getBoundingClientRect();
        return box.top + box.height / 2;
      });
      let step = 0;
      for (let i = 1; i < centres.length; i++) {
        step += Math.max(
          0,
          Math.min(1, (focus - centres[i - 1]) / (centres[i] - centres[i - 1]))
        );
      }
      const progress = step / Math.max(1, rows.length - 1);
      const point = path.getPointAtLength(length * progress);
      path.style.strokeDashoffset = String(1 - progress);
      marker.setAttribute("transform", `translate(${point.x} ${point.y})`);
      if (active !== Math.round(step)) {
        active = Math.round(step);
        rows.forEach((row, i) =>
          row.toggleAttribute("data-current", i === active)
        );
      }
    }
    function requestDraw() {
      if (!frame) frame = requestAnimationFrame(draw);
    }
    const resize = new ResizeObserver(requestDraw);
    function stop() {
      removeEventListener("scroll", requestDraw);
      removeEventListener("resize", requestDraw);
      resize.disconnect();
      cancelAnimationFrame(frame);
      frame = 0;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        stop();
        if (!entry.isIntersecting || !motion.matches) return;
        addEventListener("scroll", requestDraw, { passive: true });
        addEventListener("resize", requestDraw);
        resize.observe(section);
        requestDraw();
      },
      { rootMargin: "120px 0px" }
    );
    function sync() {
      observer.disconnect();
      stop();
      if (motion.matches) observer.observe(section);
      else {
        path.style.removeProperty("stroke-dashoffset");
        marker.setAttribute("transform", "translate(367 44)");
        rows.forEach((row) => row.removeAttribute("data-current"));
        active = -1;
      }
    }
    sync();
    motion.addEventListener("change", sync);
    return () => {
      motion.removeEventListener("change", sync);
      observer.disconnect();
      stop();
    };
  }, []);

  return (
    <section className="journey split" id="experience" ref={ref}>
      <div className="trail">
        <h2>My journey</h2>
        <Trail />
      </div>
      <ol>
        {jobs.map((job) => (
          <li key={job.period}>
            <span>{job.period}</span>
            <h3>{job.role}</h3>
            <strong>{job.company}</strong>
            <p>{job.highlights[0]}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
