"use client";

import { useEffect, useRef } from "react";
import {
  colour,
  DOT_COUNT,
  mix,
  shapes,
  type Dot,
  type ShapeName,
} from "@/lib/dots";

interface Scene {
  el: SVGElement;
  left: number;
  top: number;
  /** Middle of the figure on the page. */
  middle: number;
  centre: number;
  scale: number;
  /** 0 = before, 1 = after. Eased over time when the switch changes. */
  change: number;
}

const clamp = (n: number) => Math.min(1, Math.max(0, n));
/** Starts and stops with no visible kick. */
const ease = (t: number) => t * t * t * (t * (6 * t - 15) + 10);
/**
 * How far the group has travelled between two figures. Its top speed is only a
 * third faster than the scroll, so the dots never race against the page.
 */
const travel = (p: number) => {
  const ramp = 0.25;
  const speed = 1 / (1 - ramp);
  if (p < ramp) return (speed * p * p) / (2 * ramp);
  if (p > 1 - ramp) return 1 - (speed * (1 - p) * (1 - p)) / (2 * ramp);
  return speed * (p - ramp / 2);
};
/** Later dots start later, so a change ripples through the group. */
const stagger = (t: number, i: number) =>
  ease(clamp(t * 1.25 - (0.25 * i) / DOT_COUNT));

/** Change colour quickly, so dots are not a muddy blend for long. */
const swap = (t: number) => clamp((t - 0.4) * 5);

/** Below this width the page is a single column. Matches home.css. */
const ONE_COLUMN = 768;

const REACH = 110;
const PUSH = 22;
/** Seconds a before/after change takes. */
const CHANGE_S = 1.3;
/** How quickly the arrangement catches up with the scroll. Lower is softer. */
const FOLLOW = 14;
/** Extra canvas above and below the screen, as a share of its height. */
const BLEED = 0.15;
/** Most pixels the canvas may have, so large Retina screens stay fast. */
const MAX_PIXELS = 6_000_000;

/**
 * Draws the thirty dots on one canvas behind the page and carries them from one
 * figure to the next as the reader scrolls. Scrolling itself is never touched.
 *
 * Two things keep it smooth. The canvas sits in the page and is taller than the
 * screen, so it scrolls with the text even when a frame is late. And the group's
 * position is tied directly to the scroll, with no lag. Only the arrangement of
 * dots inside the group is eased.
 *
 * On phones the text sits between the figures, so travelling dots would cover
 * it. There each figure keeps its own dots, which fan out as it scrolls in.
 */
export function DotField() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const root = document.documentElement;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let scenes: Scene[] = [];
    let fill: { left: number; top: number; w: number; h: number } | null = null;
    let vw = 0;
    let vh = 0;
    let frame = 0;
    let last = 0;
    let bleed = 0;
    let far: boolean[] = [];
    /** Position in the story: 1.5 is halfway from figure 1 to figure 2. */
    let flow = -1;
    let pointer: { x: number; y: number } | null = null;
    const nudge = Array.from({ length: DOT_COUNT }, () => ({ x: 0, y: 0 }));

    const measure = () => {
      vw = root.clientWidth;
      vh = innerHeight;
      bleed = Math.round(vh * BLEED);
      const dpr = Math.min(
        devicePixelRatio || 1,
        2,
        Math.sqrt(MAX_PIXELS / (vw * (vh + bleed * 2)))
      );
      const w = Math.round(vw * dpr);
      const h = Math.round((vh + bleed * 2) * dpr);
      // Setting the size clears the canvas, so only do it when it changed
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        canvas.style.width = `${vw}px`;
        canvas.style.height = `${vh + bleed * 2}px`;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const known = new Map(scenes.map((s) => [s.el, s.change]));
      scenes = [...document.querySelectorAll<SVGElement>("svg[data-shape]")]
        .map((el) => ({ el, box: el.getBoundingClientRect() }))
        .filter(({ box }) => box.width > 0)
        .map(({ el, box }) => ({
          el,
          left: box.left,
          top: box.top + scrollY,
          middle: box.left + box.width / 2,
          centre: box.top + scrollY + box.height / 2,
          scale: box.width / shapes[el.dataset.shape as ShapeName].w,
          change: known.get(el) ?? (el.dataset.state === "after" ? 1 : 0),
        }));

      const area = document.querySelector("[data-dot-fill]");
      const box = area?.getBoundingClientRect();
      fill = box
        ? {
            left: box.left,
            top: box.top + scrollY,
            w: box.width,
            h: box.height,
          }
        : null;
      // Too far apart to travel in view: change over while both are off screen
      far = scenes.map(
        (s, i) => (scenes[i + 1]?.centre ?? s.centre) - s.centre > vh * 1.6
      );
      cancelAnimationFrame(frame);
      draw(performance.now());
    };

    /** Page position of the canvas's top edge. */
    let top = 0;

    /** Where a dot sits from the middle of its figure, in its before/after state. */
    const place = (scene: Scene, i: number): Dot => {
      const shape = shapes[scene.el.dataset.shape as ShapeName];
      const a = shape.before[i];
      const b = shape.after[i];
      const t = stagger(scene.change, i);
      return {
        x: scene.left - scene.middle + mix(a.x, b.x, t) * scene.scale,
        y: scene.top - scene.centre + mix(a.y, b.y, t) * scene.scale,
        r: mix(a.r, b.r, t) * scene.scale,
        hot: mix(a.hot, b.hot, swap(t)),
      };
    };

    const circle = (x: number, y: number, r: number, hot: number) => {
      if (r < 0.2 || y + r < 0 || y - r > vh + bleed * 2) return;
      ctx.fillStyle = colour(hot);
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    };

    const draw = (now: number) => {
      frame = 0;
      // After a pause, start from a normal frame rather than one long step
      const dt = last ? Math.min(0.05, Math.max(0, now - last) / 1000) : 1 / 60;
      let moving = false;
      top = scrollY - bleed;
      canvas.style.transform = `translate3d(0, ${top}px, 0)`;
      ctx.clearRect(0, 0, vw, vh + bleed * 2);

      for (const s of scenes) {
        const target = s.el.dataset.state === "after" ? 1 : 0;
        const step = dt / CHANGE_S;
        if (s.change !== target) {
          s.change =
            s.change < target
              ? Math.min(target, s.change + step)
              : Math.max(target, s.change - step);
          moving = true;
        }
      }

      if (vw < ONE_COLUMN) {
        for (const s of scenes) {
          const y = s.centre - scrollY;
          if (y < -vh || y > vh * 2) continue;
          // Closed up at the bottom edge, fully open once it is well in view
          const open = ease(clamp((vh * 1.1 - y) / (vh * 0.4)));
          for (let n = DOT_COUNT - 1; n >= 0; n--) {
            const d = place(s, n);
            circle(s.middle + d.x * open, y + bleed + d.y * open, d.r, d.hot);
          }
        }
      } else if (scenes.length) {
        const middle = scrollY + vh / 2;
        let i = 0;
        while (i < scenes.length - 1 && scenes[i + 1].centre <= middle) i++;
        const gap = (scenes[i + 1]?.centre ?? 0) - scenes[i].centre;
        const p = gap > 0 ? clamp((middle - scenes[i].centre) / gap) : 0;
        const goal = i + (far[i] ? Math.round(p) : p);
        const here = scenes[i];
        const next = scenes[Math.min(i + 1, scenes.length - 1)];
        const moved = far[i] ? Math.round(p) : travel(p);
        const groupX = mix(here.middle, next.middle, moved);
        const groupY = mix(here.centre, next.centre, moved) - top;

        const low = Math.floor(Math.min(flow, goal));
        const crossesFar = far
          .slice(Math.max(0, low), Math.ceil(Math.max(flow, goal)))
          .some(Boolean);
        if (flow < 0 || crossesFar || Math.abs(goal - flow) > 1.2) flow = goal;
        else flow += (goal - flow) * (1 - Math.exp(-dt * FOLLOW));
        if (Math.abs(goal - flow) < 0.0005) flow = goal;
        else moving = true;

        const at = Math.min(Math.floor(flow), scenes.length - 1);
        const from = scenes[at];
        const to = scenes[Math.min(at + 1, scenes.length - 1)];
        const t = flow - at;

        const dots = Array.from({ length: DOT_COUNT }, (_, n) => {
          const a = place(from, n);
          const b = place(to, n);
          const k = stagger(t, n);
          return {
            x: groupX + mix(a.x, b.x, k),
            y: groupY + mix(a.y, b.y, k),
            r: mix(a.r, b.r, k),
            hot: mix(a.hot, b.hot, swap(k)),
          };
        });

        for (let n = DOT_COUNT - 1; n >= 0; n--) {
          const { x, y, r, hot } = dots[n];
          // Dots hidden behind the big one don't need painting
          const big = dots[0];
          if (
            n &&
            r > 90 &&
            Math.hypot(x - big.x, y - big.y) + r <= big.r + 0.5
          )
            continue;

          let px = 0;
          let py = 0;
          if (pointer && r < 90) {
            const dx = x - pointer.x;
            const dy = y - bleed - pointer.y;
            const d = Math.hypot(dx, dy) || 1;
            const force = clamp(1 - d / (REACH + r)) * PUSH;
            px = (dx / d) * force;
            py = (dy / d) * force;
          }
          const off = nudge[n];
          const follow = 1 - Math.exp(-dt * 8);
          off.x += (px - off.x) * follow;
          off.y += (py - off.y) * follow;
          if (Math.abs(px - off.x) + Math.abs(py - off.y) > 0.1) moving = true;

          circle(x + off.x, y + off.y, r, hot);
        }
      }

      // The last dot grows until it is the page
      if (fill) {
        const y = fill.top - scrollY;
        const grown = clamp((vh - y) / (vh * 0.85));
        circle(
          fill.left + fill.w / 2,
          y + bleed + fill.h / 2,
          ease(grown) * (Math.hypot(fill.w, fill.h) / 2 + 4),
          1
        );
      }

      last = moving ? now : 0;
      if (moving) request();
    };

    const request = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      pointer = { x: e.clientX, y: e.clientY };
      request();
    };
    const onLeave = () => {
      pointer = null;
      request();
    };

    const resize = new ResizeObserver(measure);
    const states = new MutationObserver(request);

    const start = () => {
      root.dataset.dots = "live";
      measure();
      resize.observe(document.body);
      states.observe(document.body, {
        subtree: true,
        attributeFilter: ["data-state"],
      });
      addEventListener("scroll", request, { passive: true });
      addEventListener("resize", measure);
      addEventListener("pointermove", onMove, { passive: true });
      root.addEventListener("pointerleave", onLeave);
    };
    const stop = () => {
      delete root.dataset.dots;
      cancelAnimationFrame(frame);
      frame = 0;
      resize.disconnect();
      states.disconnect();
      removeEventListener("scroll", request);
      removeEventListener("resize", measure);
      removeEventListener("pointermove", onMove);
      root.removeEventListener("pointerleave", onLeave);
      ctx.clearRect(0, 0, vw, vh + bleed * 2);
      last = 0;
      flow = -1;
    };
    const sync = () => {
      stop();
      if (!reduced.matches) start();
    };

    sync();
    reduced.addEventListener("change", sync);
    return () => {
      reduced.removeEventListener("change", sync);
      stop();
    };
  }, []);

  return (
    <div className="dot-field" aria-hidden="true">
      <canvas ref={ref} />
    </div>
  );
}
